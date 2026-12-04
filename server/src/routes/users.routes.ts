import { Router } from "express";
import { createUser, getUsers } from "../controllers/users.controller";
import { authenticateToken } from "../middleware/authenticateToken";

const router = Router();

router.use(authenticateToken);

router.get("/", getUsers);

router.post("/", createUser);

export default router;
