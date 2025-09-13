import { Router } from "express";
import { body } from "express-validator";
import { register, login, refresh, me, logout } from "../controllers/auth.controller";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.post("/register", [
  body("name").isString().isLength({ min: 2 }),
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  body("mobile").optional().isString()
], register);

router.post("/login", [body("email").isEmail(), body("password").isString()], login);
router.post("/refresh", refresh);
router.get("/me", requireAuth, me);
router.post("/logout", logout);

export default router;
