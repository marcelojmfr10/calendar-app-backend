# 11-calendar-backend

API REST de calendario con Express, MongoDB y JWT.

## Stack

- Express 4.21.2
- Mongoose 8.13.1
- JWT 9.0.2

## Arquitectura

- routes → middlewares (express-validator, JWT) → controllers → Mongoose.

### Estructura

| Ruta | Contenido |
|---|---|
| `routes/` | auth, events |
| `controllers/` | Lógica |
| `models/` | Usuario, Evento |
| `middlewares/` | validar-campos, validar-jwt |
| `helpers/ · database/` | JWT, fechas, conexión |

## Puesta en marcha

```bash
npm install
npm start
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
| `npm start` | `node index.js` |
| `npm test` | `echo "Error: no test specified" && exit 1` |

## Notas

- No hay `.env.template`: crear `.env` con las variables listadas.
