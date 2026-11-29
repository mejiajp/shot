export type Role = 'ADMIN' | 'BASIC'

export interface AuthUser {
  id: string
  username: string
  role: Role
}

export interface LoginInput {
  username: string
  password: string
}

export interface LoginResponse {
  message: string
  token: string
  user: AuthUser
}

export interface GetMeResponse {
  user: AuthUser
}

export interface LogoutResponse {
  message: string
}
