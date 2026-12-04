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

router.post("/create", createProduct);

router.delete("/delete/:id", deleteProduct);

router.put("/update/:id", updateProduct);

export default router;
