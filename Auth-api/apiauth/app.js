require('dotenv').config(); // Carga las variables de entorno desde .env
const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');

const users = require('./routes/users');

// Abre la API a las peticiones desde Angular
app.use(cors({origin: process.env.CORS_ORIGIN || 'http://localhost:4200', credentials: true}));
app.use(express.json()); // Parsea los JSON entrantes a JavaScript;
app.use(cookieParser()); // Parsea las cookies entrantes a JavaScript;
app.use('/users', users);

// Se exporta la app para poder testearla sin abrir el puerto.
module.exports = app;

// Solo escucha cuando se ejecuta directamente (node app.js), no al importarla en los tests.
if (require.main === module) {
    app.listen(3000, () => {
        console.log('Servidor escuchando en http://localhost:3000');
    });
}