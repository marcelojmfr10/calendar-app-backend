# 11-calendar-backend

API REST de calendario con Express, MongoDB y JWT.

## Stack

- Express 4.21.2
- Mongoose 8.13.1
- JWT 9.0.2
- TypeScript 7.0.2 (`strict`), compilado a CommonJS en `dist/`

## Arquitectura

- routes → middlewares (express-validator, JWT) → controllers → Mongoose.

### Estructura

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

## Puesta en marcha

```bash
npm install
npm run dev
```

### Variables de entorno

Usadas por el código:

- `DB_CNN`
- `MONGO_DB_NAME`
- `SECRET_JWT_SEED`
- `PORT`

## Scripts

| Comando | Ejecuta |
|---|---|
| `npm run dev` | `tsx watch src/index.ts` |
| `npm run build` | `tsc` (genera `dist/`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm start` | `node dist/index.js` (requiere `npm run build` antes) |
| `npm test` | `echo "Error: no test specified" && exit 1` |

## Despliegue

`dist/` no se versiona; el hosting debe compilar.

- Build: `npm install --include=dev && npm run build`
- Start: `npm start`

`--include=dev` es necesario porque con `NODE_ENV=production` npm omite TypeScript y el build falla.

## Notas

- Las claves JSON `evento` y `eventos` siguen en español: el frontend compilado en `public/` las lee.
- Las colecciones `usuarios` y `eventos` se fijan en los modelos: sin ese nombre, Mongoose buscaría `users` y `events`, y no encontraría los datos existentes.
- No hay `.env.template`: crear `.env` con las variables listadas.
