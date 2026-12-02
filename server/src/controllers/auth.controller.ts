import { Request, Response } from "express";
import { loginService } from "../services/auth.service";
import type {
  GetMeResponse,
  LogoutResponse,
  loginInput,
} from "../types/auth.types";

// LOGIN
export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body as loginInput;

  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    !username.trim() ||
    !password
  ) {
    return res.status(400).json({
      error: "Username and password are required.",
    });
  }

  try {
    const result = await loginService(username.trim(), password);

    return res.status(200).json(result);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Invalid username or password"
    ) {
      return res.status(401).json({
        error: error.message,
      });
    }

    console.error("Login failed:", error);

    return res.status(500).json({
      error: "Login failed.",
    });
  }
};

// GET CURRENT USER
export const getMe = (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({
      error: "Unauthorized.",
    });
  }

  const response: GetMeResponse = {
    user: req.user,
  };

  return res.status(200).json(response);
};

// LOGOUT
export const logout = (req: Request, res: Response) => {
  const response: LogoutResponse = {
    message: "Logout successful. Remove the token on the client.",
  };

  return res.status(200).json(response);
};
