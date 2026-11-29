const API_URL = import.meta.env.VITE_API_URL

// API CALLER
const caller = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  if (!API_URL) {
    throw new Error('VITE_API_URL is not configured')
  }

  const token = localStorage.getItem('token')

  const headers = new Headers(options.headers)

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Request failed')
  }

  return data as T
}

export default caller
