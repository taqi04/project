export function getAttendanceName(item, user) {
  return item.employee?.name || item.name || user?.employee?.name || user?.name || '-'
}

export function getAttendanceDepartment(item, user) {
  return item.employee?.department || item.department || user?.employee?.department || '-'
}

export function getLeaveTypeName(request) {
  return request.leave_type?.name || request.leaveType?.name || request.type || 'Cuti'
}

export function getRegistrationStatus(item) {
  return item.status || item.approval_status || '-'
}

export function getRegistrationEmployee(item) {
  return item.employee || item
}

export function getPageTitle(page) {
  const titles = {
    dashboard: 'Sharpen Your Team Management with Workly HR Dashboard',
    employees: 'Employee Management Directory',
    attendance: 'Attendance Monitoring Center',
    leave: 'Leave Request Workspace',
    salary: 'Payroll Management',
    profile: 'Employee Profile Center',
    reports: 'Report Export Center',
    registrations: 'Employee Registration Approval',
    settings: 'Application Settings',
  }

  return titles[page] ?? titles.dashboard
}
