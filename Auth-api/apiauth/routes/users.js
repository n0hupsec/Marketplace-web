const express = require('express');
const app = express();
const connection = require('../db');
const {v4: uuidv4} = require('uuid');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');

// El secreto JWT se lee del entorno. Si falta, el servicio no arranca:
// es preferible un fallo claro al arranque que un secreto por defecto inseguro.
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error('Falta la variable de entorno JWT_SECRET (ver .env.example)');
}
const JWT_EXPIRES_SECONDS = Number(process.env.JWT_EXPIRES_SECONDS) || 3600; // 1h por defecto
// Por defecto la cookie va con Secure (solo HTTPS). En desarrollo local sobre
// HTTP se puede desactivar con COOKIE_SECURE=false.
const COOKIE_SECURE = process.env.COOKIE_SECURE !== 'false';
// SameSite de la cookie. 'lax' funciona entre puertos de localhost sobre HTTP;
// para despliegue en dominios distintos se usa 'none' junto con COOKIE_SECURE=true.
const COOKIE_SAMESITE = process.env.COOKIE_SAMESITE || 'lax';

// Rate limiting del login: frena los ataques de fuerza bruta a nivel de
// aplicacion (misma filosofia que vigia-ssh, pero sobre HTTP). Por defecto,
// 10 intentos por IP cada 15 minutos; al superarlo responde 429.
const loginLimiter = rateLimit({
    windowMs: Number(process.env.LOGIN_RATE_WINDOW_MS) || 15 * 60 * 1000,
    max: Number(process.env.LOGIN_RATE_MAX) || 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {message: 'Demasiados intentos de inicio de sesion. Prueba de nuevo mas tarde.'}
});

// Post para registrar nuevos usuarios

app.post('/', (req, resp) => {
    const {nombre, apellidos, email, password} = req.body;
    if (!nombre || !apellidos || !email || !password) {
        return resp.status(400).json({
            message: 'Faltan campos obligatorios'
        });
    }

    const hash = bcrypt.hashSync(password, 10);
    // Consulta parametrizada: los valores viajan separados del SQL, así que
    // no es posible inyectar (antes se concatenaba req.body directo al string).
    const query = `INSERT INTO usuarios (id, nombre, apellidos, email, password)
    VALUES (?, ?, ?, ?, ?)`;

    connection.query(query, [uuidv4(), nombre, apellidos, email, hash], (error) => {
        if (error?.errno === 1062) {
            return resp.status(400).json({
                message: 'El email ya existe'
            });
        }
        if (error) {
            // Antes cualquier error distinto de 1062 devolvía 200 "ok".
            return resp.status(500).json({
                message: 'El servidor no se encuentra disponible en estos momentos'
            });
        }

        resp.status(201).json({
            message: 'ok'
        });
    });
});

// Post para login de usuarios

app.post('/login', loginLimiter, (req, resp) => {
    const {email, password} = req.body;
    if (!email || !password) {
        return resp.status(400).json({
            message: 'Credenciales incorrectas'
        });
    }

    const query = `SELECT * FROM usuarios WHERE email = ? LIMIT 1`;
    connection.query(query, [email], (err, data) => {
        // El error se comprueba antes de usar data (antes se leía data.length
        // aunque la consulta hubiera fallado, lo que reventaba el servidor).
        if (err) {
            return resp.status(500).json({
                message: 'El servidor no se encuentra disponible en estos momentos'
            });
        }
        // Mismo mensaje para email inexistente y contraseña incorrecta: evita
        // la enumeración de usuarios (antes decía "El email no existe").
        if (data.length === 0 || !bcrypt.compareSync(password, data[0].password)) {
            return resp.status(401).json({
                message: 'Credenciales incorrectas'
            });
        }

        const user = {
            id: data[0].id,
            nombre: data[0].nombre,
            apellidos: data[0].apellidos,
            email: data[0].email
        };
        const token = jwt.sign(user, JWT_SECRET, {expiresIn: JWT_EXPIRES_SECONDS});
        resp.cookie('token', token, {
            httpOnly: true,
            secure: COOKIE_SECURE,
            sameSite: COOKIE_SAMESITE,
            maxAge: JWT_EXPIRES_SECONDS * 1000
        });
        resp.status(200).json({
            message: 'ok',
            user
        });
    });
});

// Get de comprobación del token

app.get('/check', (req, resp) => {
    if (req.cookies.token === undefined) {
        return resp.status(403).json({
            message: 'Acceso denegado'
        });
    }
    jwt.verify(req.cookies.token, JWT_SECRET, (error, decoded) => {
        if (error) {
            return resp.status(403).json({
                message: 'Acceso denegado'
            });
        }
        const user = {
            id: decoded.id,
            nombre: decoded.nombre,
            apellidos: decoded.apellidos,
            email: decoded.email
        };
        resp.status(200).json({
            message: 'ok',
            user
        });
    });
});

module.exports = app;
