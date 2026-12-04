import express from "express";
import { getTotal, getBar } from "../controllers/sales.controller";
import { authenticateToken } from "../middleware/authenticateToken";

const router = express.Router();

router.use(authenticateToken);

router.get("/total", getTotal);

router.get("/bar", getBar);

export default router;
