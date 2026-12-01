// Doble en memoria de la conexión MySQL (db.js) para los tests.
// Además de simular INSERT/SELECT, guarda cada consulta recibida para poder
// comprobar que el código usa consultas parametrizadas (SQL con "?" y los
// valores en un array aparte), que es lo que impide la inyección SQL.

const users = [];
const queries = [];
let failNext = false;

module.exports = {
    users,
    queries,

    reset() {
        users.length = 0;
        queries.length = 0;
        failNext = false;
    },

    // La siguiente consulta devolverá un error genérico de base de datos.
    failNextQuery() {
        failNext = true;
    },

    query(sql, params, cb) {
        if (typeof params === 'function') {
            cb = params;
            params = [];
        }
        queries.push({ sql, params });

        if (failNext) {
            failNext = false;
            const err = new Error('Base de datos no disponible');
            err.errno = 2002;
            return cb(err);
        }

        const s = sql.trim().toUpperCase();
        if (s.startsWith('INSERT')) {
            const [id, nombre, apellidos, email, password] = params;
            if (users.find(u => u.email === email)) {
                const err = new Error('Duplicate entry');
                err.errno = 1062;
                return cb(err);
            }
            users.push({ id, nombre, apellidos, email, password });
            return cb(null, { affectedRows: 1 });
        }
        if (s.startsWith('SELECT')) {
            // El valor llega enlazado (params[0]), nunca concatenado en el SQL.
            return cb(null, users.filter(u => u.email === params[0]));
        }
        return cb(null, []);
    }
};
