export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export const tokenStore = {
  get() {
    localStorage.removeItem('workly_token')

    return sessionStorage.getItem('workly_token')
  },
  set(token) {
    localStorage.removeItem('workly_token')
    sessionStorage.setItem('workly_token', token)
  },
  clear() {
    localStorage.removeItem('workly_token')
    sessionStorage.removeItem('workly_token')
  },
}

export async function apiRequest(path, options = {}) {
  const { timeoutMs = 25000, ...requestOptions } = options
  const token = tokenStore.get()
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs)
  const headers = {
    Accept: 'application/json',
    ...(requestOptions.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...requestOptions.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...requestOptions,
      headers,
      signal: controller.signal,
      body:
        requestOptions.body && !(requestOptions.body instanceof FormData)
          ? JSON.stringify(requestOptions.body)
          : requestOptions.body,
    })
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(
        'Backend belum merespons. Pastikan Laravel berjalan di http://127.0.0.1:8000.',
        { cause: error },
      )
    }

    throw error
  } finally {
    window.clearTimeout(timeout)
  }

  const contentType = response.headers.get('content-type') || ''

  if (!contentType.includes('application/json')) {
    if (!response.ok) {
      throw new Error('Request gagal diproses.')
    }

    return response
  }

  const payload = await response.json()

  if (!response.ok || payload.success === false) {
    const errors = payload.errors ? Object.values(payload.errors).flat().join(' ') : ''
    throw new Error(errors || payload.message || 'Request gagal diproses.')
  }

  return payload
}

export function unwrapList(payload) {
  const data = payload?.data

  if (Array.isArray(data)) {
    return data
  }

  if (Array.isArray(data?.data)) {
    return data.data
  }

  return []
}

export function toQuery(params) {
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, value)
    }
  })

  const value = query.toString()

  return value ? `?${value}` : ''
}
