import express from "express";

import {
  getOrders,
  getTopProducts,
  getTopProductsWeek,
  getBreakdown,
  createOrder,
} from "../controllers/orders.controller";

import { authenticateToken } from "../middleware/authenticateToken";

const router = express.Router();

router.use(authenticateToken);

router.get("/", getOrders);

router.get("/top", getTopProducts);

router.get("/topweek", getTopProductsWeek);

router.get("/breakdown", getBreakdown);

router.post("/create", createOrder);

export default router;
