import express from "express";
import {
  getTopProducts,
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
} from "../controllers/products.controller";
import { authenticateToken } from "../middleware/authenticateToken";

const router = express.Router();

router.use(authenticateToken);

router.get("/top", getTopProducts);

router.get("/", getProducts);

router.post("/", createProduct);

router.delete("/:id", deleteProduct);

router.put("/:id", updateProduct);

export default router;
