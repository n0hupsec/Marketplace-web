// Tests del microservicio de autenticación: registro, login, sesión y las
// correcciones de seguridad (inyección SQL, enumeración de usuarios, JWT).
jest.mock('../db', () => require('./fakeDb'));

process.env.JWT_SECRET = 's'.repeat(48);
process.env.JWT_EXPIRES_SECONDS = '3600';
process.env.COOKIE_SECURE = 'false';
process.env.LOGIN_RATE_MAX = '1000'; // el rate limit se prueba en su propio fichero

const request = require('supertest');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const app = require('../app');

const USER = {
    nombre: 'Ana',
    apellidos: 'Test',
    email: 'ana@test.com',
    password: 'Secreto123'
};

const register = (body = USER) => request(app).post('/users').send(body);
const login = (body) => request(app).post('/users/login').send(body);
const tokenFrom = (res) => {
    const cookie = (res.headers['set-cookie'] || []).find(c => c.startsWith('token='));
    return cookie ? cookie.split(';')[0].slice('token='.length) : null;
};

beforeEach(() => db.reset());

describe('Registro (POST /users)', () => {
    test('crea el usuario y responde 201', async () => {
        const res = await register();
        expect(res.status).toBe(201);
        expect(db.users).toHaveLength(1);
        expect(db.users[0].email).toBe(USER.email);
    });

    test('guarda la contraseña cifrada con bcrypt, nunca en claro', async () => {
        await register();
        const stored = db.users[0].password;
        expect(stored).not.toBe(USER.password);
        expect(bcrypt.compareSync(USER.password, stored)).toBe(true);
    });

    test('rechaza peticiones con campos obligatorios vacíos (400)', async () => {
        const res = await register({ email: 'x@test.com' });
        expect(res.status).toBe(400);
        expect(db.users).toHaveLength(0);
    });

    test('rechaza un email ya registrado (400)', async () => {
        await register();
        const res = await register();
        expect(res.status).toBe(400);
        expect(res.body.message).toBe('El email ya existe');
    });

    test('devuelve 500 si falla la base de datos (antes respondía 200)', async () => {
        db.failNextQuery();
        const res = await register();
        expect(res.status).toBe(500);
    });

    test('usa una consulta parametrizada: los datos no van dentro del SQL', async () => {
        await register();
        const { sql, params } = db.queries[0];
        expect(sql).toMatch(/VALUES \(\?, \?, \?, \?, \?\)/);
        expect(sql).not.toContain(USER.email);
        expect(params).toContain(USER.email);
    });
});

describe('Login (POST /users/login)', () => {
    beforeEach(async () => {
        await register();
        db.queries.length = 0;
    });

    test('con credenciales correctas responde 200 y emite el JWT en una cookie HttpOnly', async () => {
        const res = await login({ email: USER.email, password: USER.password });
        expect(res.status).toBe(200);
        const cookie = res.headers['set-cookie'].find(c => c.startsWith('token='));
        expect(cookie).toMatch(/HttpOnly/i);
        expect(cookie).toMatch(/SameSite=Lax/i);
        expect(res.body.user.email).toBe(USER.email);
    });

    test('el JWT lleva los datos del usuario, caduca en 1 hora y no incluye la contraseña', async () => {
        const res = await login({ email: USER.email, password: USER.password });
        const payload = jwt.verify(tokenFrom(res), process.env.JWT_SECRET);
        expect(payload.email).toBe(USER.email);
        expect(payload.exp - payload.iat).toBe(3600);
        expect(payload).not.toHaveProperty('password');
    });

    test('con contraseña incorrecta responde 401 genérico', async () => {
        const res = await login({ email: USER.email, password: 'Mala1234' });
        expect(res.status).toBe(401);
        expect(res.body.message).toBe('Credenciales incorrectas');
        expect(res.headers['set-cookie']).toBeUndefined();
    });

    test('no permite enumerar usuarios: email inexistente y contraseña mala responden igual', async () => {
        const noExiste = await login({ email: 'nadie@test.com', password: 'Algo1234' });
        const malaPass = await login({ email: USER.email, password: 'Algo1234' });
        expect(noExiste.status).toBe(malaPass.status);
        expect(noExiste.body).toEqual(malaPass.body);
    });

    test("la inyección SQL ' OR '1'='1 no permite entrar", async () => {
        const payload = "' OR '1'='1' -- ";
        const res = await login({ email: payload, password: 'x' });
        expect(res.status).toBe(401);
        const { sql, params } = db.queries[0];
        expect(sql).toBe('SELECT * FROM usuarios WHERE email = ? LIMIT 1');
        expect(params).toEqual([payload]);
    });

    test('rechaza peticiones sin email o sin contraseña (400)', async () => {
        const res = await login({ email: USER.email });
        expect(res.status).toBe(400);
    });

    test('devuelve 500 si falla la base de datos en lugar de caerse', async () => {
        db.failNextQuery();
        const res = await login({ email: USER.email, password: USER.password });
        expect(res.status).toBe(500);
    });
});

describe('Comprobación de sesión (GET /users/check)', () => {
    const sign = (payload, secret = process.env.JWT_SECRET, opts = { expiresIn: 3600 }) =>
        jwt.sign(payload, secret, opts);

    test('sin cookie responde 403', async () => {
        const res = await request(app).get('/users/check');
        expect(res.status).toBe(403);
    });

    test('con un token válido responde 200 con el usuario', async () => {
        const token = sign({ id: 'u1', nombre: 'Ana', apellidos: 'Test', email: USER.email });
        const res = await request(app).get('/users/check').set('Cookie', `token=${token}`);
        expect(res.status).toBe(200);
        expect(res.body.user.email).toBe(USER.email);
    });

    test('rechaza un token firmado con otro secreto (403)', async () => {
        const token = sign({ id: 'u1', email: 'admin@test.com' }, 'otro-secreto-que-no-es-el-bueno-1234567890');
        const res = await request(app).get('/users/check').set('Cookie', `token=${token}`);
        expect(res.status).toBe(403);
    });

    test('rechaza un token caducado (403)', async () => {
        const token = sign({ id: 'u1', email: USER.email }, process.env.JWT_SECRET, { expiresIn: -10 });
        const res = await request(app).get('/users/check').set('Cookie', `token=${token}`);
        expect(res.status).toBe(403);
    });
});
