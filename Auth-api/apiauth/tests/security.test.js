// Tests de las protecciones que dependen de la configuración al arrancar:
// rate limiting del login y la exigencia de un JWT_SECRET.
// Cada fichero de Jest tiene su propio registro de módulos, así que aquí el
// limitador empieza de cero con un máximo bajo.
jest.mock('../db', () => require('./fakeDb'));

process.env.JWT_SECRET = 's'.repeat(48);
process.env.COOKIE_SECURE = 'false';
process.env.LOGIN_RATE_MAX = '3';

const request = require('supertest');
const app = require('../app');

describe('Rate limiting del login', () => {
    test('a partir del intento 4 desde la misma IP responde 429', async () => {
        const codes = [];
        for (let i = 0; i < 5; i++) {
            const res = await request(app)
                .post('/users/login')
                .send({ email: 'x@test.com', password: 'Mala1234' });
            codes.push(res.status);
        }
        expect(codes.slice(0, 3)).toEqual([401, 401, 401]);
        expect(codes.slice(3)).toEqual([429, 429]);
    });

    test('el 429 explica el motivo y expone las cabeceras estándar RateLimit', async () => {
        const res = await request(app)
            .post('/users/login')
            .send({ email: 'x@test.com', password: 'Mala1234' });
        expect(res.status).toBe(429);
        expect(res.body.message).toMatch(/Demasiados intentos/);
        expect(res.headers).toHaveProperty('ratelimit-limit', '3');
    });

    test('el registro no está limitado por el rate limit del login', async () => {
        const res = await request(app)
            .post('/users')
            .send({ nombre: 'Ana', apellidos: 'Test', email: 'ana@test.com', password: 'Secreto123' });
        expect(res.status).toBe(201);
    });
});

describe('Configuración obligatoria', () => {
    test('el servicio no arranca sin JWT_SECRET (sin secreto por defecto inseguro)', () => {
        const saved = process.env.JWT_SECRET;
        delete process.env.JWT_SECRET;
        try {
            jest.isolateModules(() => {
                expect(() => require('../routes/users')).toThrow(/JWT_SECRET/);
            });
        } finally {
            process.env.JWT_SECRET = saved;
        }
    });
});
