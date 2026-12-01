# Auditoría de seguridad

Revisión de seguridad del propio proyecto (marketplace de artículos, proveedores y
ofertas) y correcciones aplicadas. El objetivo es dejar constancia de los fallos que
tenía la versión de bootcamp y de cómo se han remediado.

Arquitectura: frontend Angular + API REST en Spring Boot (catálogo) + microservicio
de autenticación en Node/Express (registro, login y validación de JWT) + MySQL.

## Hallazgos y correcciones

| # | Severidad | Hallazgo | Estado |
|---|-----------|----------|--------|
| 1 | **Crítica** | Inyección SQL en `Auth-api` (registro y login) | Corregido |
| 2 | **Alta** | Credenciales de base de datos en claro en el código | Corregido |
| 3 | **Alta** | Secreto de firma JWT en claro y hardcodeado | Corregido |
| 4 | Media | Token JWT con expiración de 60 s (inutilizable) | Corregido |
| 5 | Media | Enumeración de usuarios en el login | Corregido |
| 6 | Media | El registro devolvía `200 OK` ante errores de BD | Corregido |
| 7 | Baja | Login leía la respuesta antes de comprobar el error | Corregido |
| 8 | **Crítica** | API de catálogo (Spring) sin autenticación alguna | Corregido |
| 9 | Media | Login sin límite de intentos (fuerza bruta) | Corregido |

### 1. Inyección SQL (crítica)

El microservicio de auth construía las consultas concatenando directamente la
entrada del usuario:

```js
// Antes
const query = `SELECT * FROM usuarios WHERE email = '${req.body.email}'`;
```

Un valor como `' OR '1'='1' -- ` en el campo email altera la consulta. En el
registro ocurría lo mismo con `nombre`, `apellidos` y `email`.

**Corrección:** consultas parametrizadas; los valores viajan separados del SQL y el
driver los escapa.

```js
// Después
const query = `SELECT * FROM usuarios WHERE email = ? LIMIT 1`;
connection.query(query, [email], (err, data) => { ... });
```

### 2 y 3. Secretos en el código (alta)

La contraseña de MySQL (`application.properties` del backend Spring y `db.js` del
microservicio) y el secreto de firma del JWT estaban escritos en claro dentro del
repositorio. Cualquiera con acceso al código tenía las credenciales.

**Corrección:** todos los secretos se leen de variables de entorno. El microservicio
usa `dotenv` y un `.env` ignorado por git; se proporciona un `.env.example` como
plantilla. El backend Spring resuelve `${DB_PASSWORD}`, `${DB_USERNAME}` y `${DB_URL}`
desde el entorno. Si falta `JWT_SECRET`, el servicio **no arranca** (fallo explícito
en lugar de un secreto por defecto inseguro).

### 4. Expiración del JWT (media)

El token caducaba a los 60 segundos. Ahora la validez es configurable
(`JWT_EXPIRES_SECONDS`, 1 hora por defecto) y la cookie se alinea con ese tiempo.

### 5. Enumeración de usuarios (media)

El login respondía "El email no existe" o "contraseña incorrecta" según el caso, lo
que permite deducir qué correos están registrados. Ahora ambos casos devuelven el
mismo mensaje genérico y el mismo código `401`.

### 6 y 7. Robustez (media / baja)

El registro devolvía `200 OK` ante cualquier error de BD distinto de "email
duplicado". El login accedía a `data.length` antes de comprobar si la consulta había
fallado, lo que podía tumbar el servicio. Ambos se han corregido comprobando el error
primero y devolviendo `500` cuando corresponde.

### 8. API de catálogo sin autenticación (crítica)

El JWT y el microservicio de auth solo protegían la interfaz de Angular. El API REST
de Spring (`/api/articulos`, `/api/proveedores`, `/api/ofertas`) **no validaba nada**:
no había Spring Security, ni filtro, ni `@PreAuthorize`. Cualquiera podía saltarse el
frontend y leer, crear, modificar o borrar datos con un simple `curl`:

```bash
# Antes: esto funcionaba sin ningún token
curl -X DELETE http://localhost:8080/api/articulos/<id>
```

El candado estaba en la puerta de la interfaz, pero la puerta de atrás (el API) estaba
abierta de par en par.

**Corrección:** un filtro (`JwtAuthFilter`) valida en el backend el mismo JWT que emite
el servicio de auth antes de dejar pasar cualquier petición a `/api/*`. El token se lee
de la cookie `token` o de la cabecera `Authorization: Bearer`; si falta o no es válido,
responde `401`. Así la autenticación deja de ser decorativa y se aplica donde están los
datos.

### 9. Sin límite de intentos en el login (media)

El endpoint de login aceptaba intentos ilimitados, lo que permitía ataques de fuerza
bruta o de diccionario contra las contraseñas.

**Corrección:** rate limiting por IP (`express-rate-limit`): 10 intentos cada 15 minutos
por defecto, configurable, y `429` al superarlo. Es la misma idea que persigue el
proyecto [vigia-ssh](https://github.com/mario98721/vigia-ssh) pero a nivel de aplicación
HTTP en lugar de SSH.

## Notas de despliegue

- Copia `Auth-api/apiauth/.env.example` a `Auth-api/apiauth/.env` y rellena los valores.
- Arranca el backend Spring con las variables en el entorno, por ejemplo:
  `DB_PASSWORD=tu_password mvn spring-boot:run` (o configúralas en el IDE).
- Nunca subas un `.env` real ni vuelvas a escribir credenciales en el código.

## Pendiente / mejoras futuras

Fuera del alcance de esta pasada, pero recomendable: rotación del secreto JWT,
cabeceras de seguridad (helmet), validación de esquema de entrada (p. ej.
express-validator o Joi) y servir todo tras HTTPS con un proxy inverso.
