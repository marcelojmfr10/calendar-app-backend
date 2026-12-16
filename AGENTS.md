# AGENTS.md — 11-calendar-backend

API REST de calendario con Express, MongoDB y JWT.

## Stack

- Express 4.21.2
- Mongoose 8.13.1
- JWT 9.0.2
- TypeScript 7.0.2 (`strict`), compilado a CommonJS en `dist/`

## Comandos

Gestor de paquetes: `npm`.

| Comando | Ejecuta |
|---|---|
| `npm run dev` | `tsx watch src/index.ts` |
| `npm run build` | `tsc` (genera `dist/`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm start` | `node dist/index.js` (requiere `npm run build` antes) |
| `npm test` | `echo "Error: no test specified" && exit 1` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/index.ts` | Punto de entrada |
| `src/routes/` | auth, events |
| `src/controllers/` | Lógica |
| `src/models/` | User, Event |
| `src/middlewares/` | validate-fields, validate-jwt |
| `src/helpers/ · src/database/` | JWT, fechas, conexión |
| `src/types/` | Tipos de `Express.Request` y variables de entorno |
| `public/` | Frontend compilado |

## Arquitectura

- routes → middlewares (express-validator, JWT) → controllers → Mongoose.

## Convenciones

- TypeScript `strict`. Código en inglés (archivos, identificadores y comentarios), mensajes de salida en español.

## Precauciones

- Las claves JSON `evento` y `eventos` siguen en español: el frontend compilado en `public/` las lee.
- Las colecciones `usuarios` y `eventos` se fijan en los modelos: sin ese nombre, Mongoose buscaría `users` y `events`, y no encontraría los datos existentes.
- `dist/` no se versiona: el hosting compila (ver Despliegue en README.md).
- No hay `.env.template`: crear `.env` con las variables listadas.
- Variables de entorno: `DB_CNN`, `MONGO_DB_NAME`, `SECRET_JWT_SEED`, `PORT`. No versionar valores reales.

Más detalle en [README.md](./README.md).
