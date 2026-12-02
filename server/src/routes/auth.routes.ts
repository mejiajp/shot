import { Router } from "express";

import {
  login,
  getMe,
  logout,
  authenticateToken,
} from "../controllers/auth.controller";

const router = Router();

router.post("/login", login);

router.get("/me", authenticateToken, getMe);

router.post("/logout", logout);

export default router;
