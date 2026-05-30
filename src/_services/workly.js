import { API_BASE_URL, apiRequest, toQuery, tokenStore, unwrapList } from '../_api'

export async function getSessionUser() {
  const response = await apiRequest('/me')

  return response.data
}

export async function login(credentials) {
  const response = await apiRequest('/login', {
    method: 'POST',
    body: credentials,
  })

  tokenStore.set(response.data.token)

  return response.data.user
}

export async function register(payload) {
  return apiRequest('/register', {
    method: 'POST',
    body: payload,
  })
}

export async function logout() {
  return apiRequest('/logout', { method: 'POST' })
}

function getSettledValue(result, fallback = null) {
  return result.status === 'fulfilled' ? result.value : fallback
}

function throwWhenAllFailed(results) {
  const failed = results.filter((result) => result.status === 'rejected')

  if (failed.length === results.length && failed[0]?.reason) {
    throw failed[0].reason
  }
}

export async function loadWorklyData(user, search = '') {
  if (user.role === 'admin') {
    const [leaveTypesResult, ...results] = await Promise.allSettled([
      apiRequest('/leave-types', { timeoutMs: 45000 }),
      apiRequest('/dashboard/admin', { timeoutMs: 45000 }),
      apiRequest(`/employees${toQuery({ search, per_page: 50 })}`, { timeoutMs: 45000 }),
      apiRequest('/attendances?per_page=50', { timeoutMs: 45000 }),
      apiRequest('/salaries?per_page=50', { timeoutMs: 45000 }),
      apiRequest('/leave-requests?per_page=50', { timeoutMs: 45000 }),
      apiRequest('/registration-requests?status=all&per_page=50', { timeoutMs: 45000 }),
    ])
    throwWhenAllFailed(results)

    const leaveTypesResponse = getSettledValue(leaveTypesResult, { data: [] })
    const [
      dashboardResponse,
      employeesResponse,
      attendancesResponse,
      salariesResponse,
      leavesResponse,
      registrationsResponse,
    ] = results.map((result) => getSettledValue(result))

    return {
      attendance: unwrapList(attendancesResponse),
      dashboardData: dashboardResponse?.data || null,
      employees: unwrapList(employeesResponse),
      leaveRequests: unwrapList(leavesResponse),
      leaveTypes: leaveTypesResponse.data || [],
      registrations: unwrapList(registrationsResponse),
      salaryRows: unwrapList(salariesResponse),
    }
  }

  const [leaveTypesResult, ...results] = await Promise.allSettled([
    apiRequest('/leave-types', { timeoutMs: 45000 }),
    apiRequest('/dashboard/employee', { timeoutMs: 45000 }),
    apiRequest('/attendance/me?per_page=50', { timeoutMs: 45000 }),
    apiRequest('/salary/me', { timeoutMs: 45000 }),
    apiRequest('/leave-requests/me?per_page=50', { timeoutMs: 45000 }),
  ])
  throwWhenAllFailed(results)

  const leaveTypesResponse = getSettledValue(leaveTypesResult, { data: [] })
  const [
    dashboardResponse,
    attendancesResponse,
    salariesResponse,
    leavesResponse,
  ] = results.map((result) => getSettledValue(result))

  return {
    attendance: unwrapList(attendancesResponse),
    dashboardData: dashboardResponse?.data || null,
    employees: user.employee ? [user.employee] : [],
    leaveRequests: unwrapList(leavesResponse),
    leaveTypes: leaveTypesResponse.data || [],
    registrations: [],
    salaryRows: salariesResponse?.data || [],
  }
}

export function checkIn() {
  return apiRequest('/attendance/check-in', { method: 'POST' })
}

export function checkOut() {
  return apiRequest('/attendance/check-out', { method: 'POST' })
}

export function updateRegistrationStatus(id, status) {
  return apiRequest(`/registration-requests/${id}/approval`, {
    method: 'PUT',
    body: { status },
  })
}

export function createEmployee(payload) {
  return apiRequest('/employees', {
    method: 'POST',
    body: payload,
  })
}

export function disableEmployee(id) {
  return apiRequest(`/employees/${id}`, { method: 'DELETE' })
}

export function updateLeaveApproval(id, status) {
  return apiRequest(`/leave-requests/${id}/approval`, {
    method: 'PUT',
    body: { status },
  })
}

export function createLeave(payload) {
  return apiRequest('/leave-requests', {
    method: 'POST',
    body: payload,
  })
}

export function createSalary(payload) {
  return apiRequest('/salaries', {
    method: 'POST',
    body: payload,
  })
}

export function updateProfile(payload) {
  if (payload instanceof FormData) {
    payload.append('_method', 'PUT')

    return apiRequest('/profile', {
      method: 'POST',
      body: payload,
      timeoutMs: 45000,
    })
  }

  return apiRequest('/profile', {
    method: 'PUT',
    body: payload,
    timeoutMs: 45000,
  })
}

export async function exportReport(type, format) {
  const response = await fetch(`${API_BASE_URL}/reports/${type}/export?format=${format}`, {
    headers: {
      Accept: '*/*',
      Authorization: `Bearer ${tokenStore.get()}`,
    },
  })

  if (!response.ok) {
    throw new Error('Export laporan gagal.')
  }

  return response.blob()
}
