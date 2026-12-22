const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function request(path, options = {}) {
  if (!API_URL) {
    throw new Error('API configuration is missing. Set VITE_API_URL in the frontend environment.')
  }

  let response
  try {
    response = await fetch(`${API_URL}${path}`, { credentials: 'include', ...options })
  } catch {
    throw new Error('Unable to connect to the server. Please check that the backend is running.')
  }

  const result = await response.json().catch(() => null)
  if (!response.ok || result?.success !== true) {
    const error = new Error(result?.message || 'The request could not be completed.')
    error.errors = Array.isArray(result?.errors) ? result.errors : []
    throw error
  }
  return result
}

export function submitContact(payload) {
  return request('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function submitQuote(payload) {
  return request('/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function adminLogin(payload) {
  return request('/admin/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function adminLogout() {
  return request('/admin/auth/logout', { method: 'POST' })
}

export function adminMe() {
  return request('/admin/auth/me')
}

export function adminRequest(path, options = {}) {
  return request(`/admin${path}`, options)
}
