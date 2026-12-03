import { Request, Response, NextFunction } from "express";

import {
  verifyToken,
  getAuthenticatedUserService,
} from "../services/auth.service";

export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : undefined;

  if (!token) {
    return res.status(401).json({
      error: "Unauthorized, token missing",
    });
  }

  try {
    // 1. Verify JWT
    const payload = verifyToken(token);

    // 2. Verify user against database
    const user = await getAuthenticatedUserService(payload);

    // 3. Attach current user to request
    req.user = user;

    return next();
  } catch (error) {
    return res.status(401).json({
      error: "Invalid, expired, or inactive token",
    });
  }
};
