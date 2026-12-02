import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import type {
  AuthUser,
  SignInResponse,
  TokenPayload,
} from "../types/auth.types";

const JWT_SECRET = process.env.JWT_SECRET;

const prisma = new PrismaClient();
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not configured");
}

// LOGIN
export const loginService = async (
  username: string,
  password: string
): Promise<SignInResponse> => {
  const user = await prisma.user.findUnique({
    where: { username },
  });

  if (!user || !user.isActive) {
    throw new Error("Invalid username or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Invalid username or password");
  }

  const authenticatedUser: AuthUser = {
    id: user.id,
    username: user.username,
    role: user.role,
  };

  const payload: TokenPayload = {
    id: user.id,
    username: user.username,
    role: user.role,
  };

  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: "8h",
  });

  return {
    message: "Login successful",
    token,
    user: authenticatedUser,
  };
};

// VERIFY TOKEN
export const verifyToken = (token: string): TokenPayload => {
  const decoded = jwt.verify(token, JWT_SECRET);

  if (
    typeof decoded !== "object" ||
    decoded === null ||
    !("id" in decoded) ||
    !("username" in decoded) ||
    !("role" in decoded) ||
    typeof decoded.id !== "string" ||
    typeof decoded.username !== "string" ||
    (decoded.role !== "ADMIN" && decoded.role !== "BASIC")
  ) {
    throw new Error("Invalid token payload");
  }

  return {
    id: decoded.id,
    username: decoded.username,
    role: decoded.role,
  };
};

// VERIFY CURRENT USER IN DATABASE
export const getAuthenticatedUserService = async (
  payload: TokenPayload
): Promise<TokenPayload> => {
  const user = await prisma.user.findUnique({
    where: { id: payload.id },
  });

  if (!user || !user.isActive) {
    throw new Error("User is inactive or no longer exists");
  }

  return {
    id: user.id,
    username: user.username,
    role: user.role,
  };
};
