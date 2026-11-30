// All calls to the Notes API live here
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function request(path, { method = 'GET', body, token } = {}) {
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Cannot reach the server. Is the API running?')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Something went wrong')
  return data
}

export const signup = (body) => request('/api/auth/signup', { method: 'POST', body })
export const login = (body) => request('/api/auth/login', { method: 'POST', body })
export const getNotes = (token) => request('/api/notes', { token })
export const addNote = (token, body) => request('/api/notes', { method: 'POST', body, token })
export const updateNote = (token, id, body) =>
  request(`/api/notes/${id}`, { method: 'PUT', body, token })
export const deleteNote = (token, id) =>
  request(`/api/notes/${id}`, { method: 'DELETE', token })
