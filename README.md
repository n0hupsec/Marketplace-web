# Marketplace — Gestión de artículos, proveedores y ofertas

[![CI](https://github.com/n0hupsec/Marketplace-web/actions/workflows/ci.yml/badge.svg)](https://github.com/n0hupsec/Marketplace-web/actions/workflows/ci.yml)

Aplicación web full-stack de gestión comercial centrada en relacionar **artículos**,
**proveedores** y **ofertas**: se dan de alta artículos y proveedores y, a partir de
ellos, se crean ofertas (un proveedor ofrece un artículo a un precio y un plazo de
entrega) que más tarde pueden consultarse. Incluye registro, inicio de sesión y sesión
de usuario mediante JWT.

La base de la aplicación es mi **proyecto final del Bootcamp Full Stack Web Developer**:
diseñé y construí las tres capas (interfaz, API y autenticación) y la comunicación entre
ellas. Después se amplió con una revisión de seguridad, tests automáticos, CI y la
migración a Angular 22.

![Pantalla de inicio de sesión](docs/InicioApp.png)

## Arquitectura

El flujo de una petición atraviesa las capas de la aplicación:

```
USUARIO  →  ANGULAR  →  API REST (SPRING BOOT)  →  JPA / HIBERNATE  →  MYSQL
                     ↘  AUTENTICACIÓN (NODE / EXPRESS)
```

- **Frontend (Angular).** Interfaz gráfica: login, registro, panel principal y los
  apartados de artículos, proveedores y ofertas. Al crear un artículo, por ejemplo, se
  envía una petición HTTP `POST` con sus datos al backend.
- **API REST (Spring Boot).** Recibe las peticiones del frontend, aplica la lógica de
  negocio en los servicios y, mediante JPA/Hibernate, la traduce a consultas sobre MySQL.
- **Autenticación (Node.js + Express).** Registro de usuarios, inicio de sesión y
  comprobación de credenciales; emite el JWT de sesión que después valida el backend.
- **Base de datos (MySQL).** Persiste artículos, proveedores, ofertas y usuarios.

## Stack

| Capa | Tecnología |
|------|------------|
| Frontend | Angular 22 (TypeScript) |
| API de catálogo | Spring Boot 2.6 (Java 8), Spring Data JPA / Hibernate |
| Autenticación | Node.js + Express, bcrypt, JWT |
| Base de datos | MySQL 8 |
| Infraestructura | Docker + docker-compose |

## Funcionalidad

- **CRUD completo** de artículos y proveedores: crear, ver, editar y eliminar.
- Creación de **ofertas** relacionando un artículo con un proveedor (precio y plazo).
- Búsqueda y paginación en los listados.
- **Registro y login** con contraseña cifrada (bcrypt) y sesión mediante JWT.

## Seguridad

Tras la versión de bootcamp se hizo una revisión de seguridad y se corrigieron las
brechas que aparecen en [`SECURITY.md`](./SECURITY.md):

- **Inyección SQL** en registro y login → consultas parametrizadas.
- **Secretos en claro** (contraseña de BD, secreto JWT) → variables de entorno.
- **API de catálogo sin autenticación** → filtro que valida el JWT en el backend.
- **Fuerza bruta en el login** → rate limiting por IP.
- Expiración del token, enumeración de usuarios y manejo de errores.

## Tests

El proyecto tiene **92 tests automáticos** que se ejecutan en cada push con GitHub Actions:

| Capa | Herramientas | Tests | Qué cubren |
|------|--------------|------:|------------|
| Autenticación (Node) | Jest + Supertest | 21 | Registro y login, cookie JWT, consultas parametrizadas frente a inyección SQL, enumeración de usuarios, rate limiting y secreto obligatorio |
| API de catálogo (Spring) | JUnit 5 + MockMvc + H2 | 19 | Filtro JWT (token válido, caducado, manipulado, de otro secreto y emitido por el micro de Node), API cerrado sin sesión y CRUD de proveedores de punta a punta |
| Frontend (Angular) | Jasmine + Karma | 52 | Interceptor que envía la cookie al API, servicios HTTP, guard de sesión, formulario y panel de proveedores y renderizado de los componentes |

La CI comprueba además que el build de producción de Angular y las imágenes Docker se
construyen correctamente.

Para ejecutarlos en local:

```bash
cd Auth-api/apiauth && npm test
cd Backend/spring_apirest && mvn test
cd Frontend/angular_app && npx ng test --watch=false --browsers=ChromeHeadlessCI
```

## Cómo ejecutarlo

### Opción recomendada — Docker

```bash
cp .env.example .env     # y rellena DB_PASSWORD y JWT_SECRET
docker compose up --build
```

- Frontend: http://localhost:4200
- API de catálogo: http://localhost:8080/api
- Auth: http://localhost:3000/users

Para generar un `JWT_SECRET` adecuado (mínimo 32 caracteres):

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Al arrancar, la base de datos se siembra con un catálogo de ejemplo y un **usuario de
demostración** listo para entrar:

- **Usuario:** `demo@demo.com`
- **Contraseña:** `Demo1234`

## Endpoints principales

**Auth (Node, `:3000`)**

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/users` | Registro de usuario |
| POST | `/users/login` | Login (devuelve cookie JWT) |
| GET | `/users/check` | Valida la sesión |

**Catálogo (Spring, `:8080`) — requieren JWT válido**

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET/POST/PUT/DELETE | `/api/articulos` | Artículos (CRUD) |
| GET/POST/PUT/DELETE | `/api/proveedores` | Proveedores (CRUD) |
| GET/POST | `/api/ofertas` | Ofertas |

## Estructura del repositorio

```
.
├── Frontend/angular_app     # SPA Angular
├── Backend/spring_apirest   # API REST de catálogo (Java/Spring)
├── Auth-api/apiauth         # Microservicio de autenticación (Node)
├── Database/app.sql         # Esquema y datos MySQL
├── docker-compose.yml       # Orquesta los 4 servicios
├── docs/                    # Capturas
└── SECURITY.md              # Auditoría de seguridad
```

## Cómo se ha hecho

La aplicación base es del bootcamp. La revisión de seguridad, los tests, la CI y la
migración de versiones se hicieron con ayuda de IA.

---

Autor: **Mario Diaz**

