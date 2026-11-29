import caller from './caller'

import type {
  LoginInput,
  LoginResponse,
  GetMeResponse,
  LogoutResponse,
} from '../types/auth.types'

// LOGIN
export const login = async (
  credentials: LoginInput
): Promise<LoginResponse> => {
  const response = await caller<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })

  localStorage.setItem('token', response.token)

  return response
}

// GET CURRENT USER
export const getMe = async (): Promise<GetMeResponse> =>
  caller<GetMeResponse>('/auth/me')

// LOGOUT
export const logout = async (): Promise<LogoutResponse> => {
  try {
    return await caller<LogoutResponse>('/auth/logout', {
      method: 'POST',
    })
  } finally {
    localStorage.removeItem('token')
  }
}
