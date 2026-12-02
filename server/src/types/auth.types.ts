import type { Role } from "@prisma/client";

export interface loginInput {
  username: string;
  password: string;
}

export interface AuthUser {
  id: string;
  username: string;
  role: Role;
}

export interface TokenPayload {
  id: string;
  username: string;
  role: Role;
}

export interface SignInResponse {
  message: string;
  token: string;
  user: AuthUser;
}

export interface GetMeResponse {
  user: AuthUser;
}

export interface LogoutResponse {
  message: string;
}

// EXTEND EXPRESS REQUEST
declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}
