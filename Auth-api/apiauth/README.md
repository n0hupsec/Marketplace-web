# API Node (microservicio de autenticación)

Registro, login y validación de JWT. Lee su configuración de variables de entorno
(ver `.env.example`).

## Puesta en marcha

1. Copia `.env.example` a `.env` y rellena los valores (credenciales de BD y `JWT_SECRET`).
2. Instala dependencias: `npm install`
3. Arranca: `npm start`

## Configuración de MySQL

Si usas autenticación nativa, ajusta el usuario de la base de datos (sustituye
`TU_PASSWORD` por la contraseña que pondrás en `.env`, no la escribas aquí):

```sql
ALTER USER 'root'@'localhost'
IDENTIFIED WITH mysql_native_password
BY 'TU_PASSWORD';
FLUSH PRIVILEGES;
```
