/*
event routes
host + /api/events
*/

import { Router } from "express";
import { check } from "express-validator";
import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/events";
import { validateFields } from "../middlewares/validate-fields";
import { validateJWT } from "../middlewares/validate-jwt";
import { isDate } from "../helpers/isDate";

const router = Router();

// every route below requires a valid jwt; a public route must be placed above this line
router.use(validateJWT);

// second argument: middlewares
router.get("/", getEvents);

router.post(
  "/",
  [
    check("title", "El título es obligatorio").not().isEmpty(),
    check("start", "Fecha de inicio es obligatoria").custom(isDate),
    check("end", "Fecha de finalización es obligatoria").custom(isDate),
    validateFields,
  ],
  createEvent,
);

router.put(
  "/:id",
  [
    check("title", "El título es obligatorio").not().isEmpty(),
    check("start", "Fecha de inicio es obligatoria").custom(isDate),
    check("end", "Fecha de finalización es obligatoria").custom(isDate),
    validateFields,
  ],
  updateEvent,
);
router.delete("/:id", deleteEvent);

export default router;
