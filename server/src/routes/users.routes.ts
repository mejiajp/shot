import { Router } from "express";
import {
  createUser,
  getUsers,
  updateUser,
} from "../controllers/users.controller";
import { authenticateToken } from "../middleware/authenticateToken";

const router = Router();

router.use(authenticateToken);

router.get("/", getUsers);

router.post("/", createUser);

router.patch("/:id", updateUser);

export default router;
