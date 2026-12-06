import { Router } from "express";
import {
  createUser,
  getUsers,
  updateUser,
} from "../controllers/users.controller";
import { authenticateToken } from "../middleware/authenticateToken";
import { deactivateUser } from "../services/users.service";

const router = Router();

router.use(authenticateToken);

router.get("/", getUsers);

router.post("/", createUser);

router.patch("/:id", updateUser);

router.patch("/:id/deactivate", deactivateUser);

export default router;
