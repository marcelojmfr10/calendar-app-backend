# AGENTS.md — 11-calendar-backend

API REST de calendario con Express, MongoDB y JWT.

## Stack

- Express 4.21.2
- Mongoose 8.13.1
- JWT 9.0.2

## Comandos

Gestor de paquetes: `npm`.

| Comando | Ejecuta |
|---|---|
| `npm start` | `node index.js` |
| `npm test` | `echo "Error: no test specified" && exit 1` |

## Estructura

| Ruta | Contenido |
|---|---|
| `routes/` | auth, events |
| `controllers/` | Lógica |
| `models/` | Usuario, Evento |
| `middlewares/` | validar-campos, validar-jwt |
| `helpers/ · database/` | JWT, fechas, conexión |

## Arquitectura

- routes → middlewares (express-validator, JWT) → controllers → Mongoose.

## Convenciones

- CommonJS, nombres en español.

## Precauciones

- No hay `.env.template`: crear `.env` con las variables listadas.
- Variables de entorno: `DB_CNN`, `MONGO_DB_NAME`, `SECRET_JWT_SEED`, `PORT`. No versionar valores reales.

Más detalle en [README.md](./README.md).
