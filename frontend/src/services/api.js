const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
const TOKEN_STORAGE_KEY = 'admitflow_auth_token'

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {})
  headers.set('Content-Type', 'application/json')

  const token = window.localStorage.getItem(TOKEN_STORAGE_KEY)
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers })
  const contentType = response.headers.get('content-type') || ''
  const responseBody =
    response.status === 204
      ? null
      : contentType.includes('application/json')
        ? await response.json()
        : await response.text()

  if (!response.ok) {
    const message =
      typeof responseBody === 'string' ? responseBody : responseBody?.message
    throw new Error(message || `Request failed (${response.status}).`)
  }

  return responseBody
}

const api = {
  get(path) {
    return request(path, { method: 'GET' })
  },
  post(path, body) {
    return request(path, { method: 'POST', body: JSON.stringify(body) })
  },
}

export default api
