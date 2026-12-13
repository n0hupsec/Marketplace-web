const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'app',
    // MySQL 8 usa caching_sha2_password: sin TLS hace falta permitir pedir la clave publica.
    // Solo se activa con DB_ALLOW_PUBLIC_KEY_RETRIEVAL=true (red interna de docker-compose).
    allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true'
})

module.exports = connection;