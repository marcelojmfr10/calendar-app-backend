/*
user routes
host + /api/auth
*/

import { Router } from "express";
import { check } from "express-validator";
import {
  createUser,
  loginUser,
  renewToken,
} from "../controllers/auth";
import { validateFields } from "../middlewares/validate-fields";
import { validateJWT } from "../middlewares/validate-jwt";

const router = Router();

// second argument: middlewares
router.post(
  "/",
  [
    check("email", "El email es obligatorio").isEmail(),
    check("password", "El password debe de ser de 6 caracteres").isLength({
      min: 6,
    }),
    validateFields,
  ],
  loginUser,
);

router.post(
  "/new",
  [
    check("name", "El nombre es obligatorio").not().isEmpty(),
    check("email", "El email es obligatorio").isEmail(),
    check("password", "El password debe de ser de 6 caracteres").isLength({
      min: 6,
    }),
    validateFields,
  ],
  createUser,
);

router.get("/renew", validateJWT, renewToken);

export default router;
