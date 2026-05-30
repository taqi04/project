import { useEffect, useMemo, useState } from 'react'
import { tokenStore } from './_api'
import {
  checkIn,
  checkOut,
  createEmployee,
  createLeave,
  createSalary,
  disableEmployee,
  exportReport,
  getSessionUser,
  loadWorklyData,
  login,
  logout,
  register,
  updateLeaveApproval,
  updateProfile,
  updateRegistrationStatus,
} from './_services/workly'
import { employeeNavigation, navigation } from './_utils/navigation'
import { loadSettings, saveSettings } from './_utils/settings'
import { getRegistrationStatus } from './_utils/workly'
import BootScreen from './components/BootScreen'
import DashboardLayout from './layouts/DashboardLayout'
import AdminDashboardPage from './pages/admin'
import EmployeesPage from './pages/admin/employees'
import RegistrationsPage from './pages/admin/registrations'
import ReportsPage from './pages/admin/reports'
import AttendancePage from './pages/attendance'
import AuthPage from './pages/auth'
import EmployeeDashboardPage from './pages/employee'
import LeavePage from './pages/leave'
import ProfilePage from './pages/profile'
import SalaryPage from './pages/salary'
import SettingsPage from './pages/settings'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [authMode, setAuthMode] = useState('login')
  const [authNotice, setAuthNotice] = useState('')
  const [authLoading, setAuthLoading] = useState(true)
  const [dataLoading, setDataLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [currentUser, setCurrentUser] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [employees, setEmployees] = useState([])
  const [attendance, setAttendance] = useState([])
  const [leaveRequests, setLeaveRequests] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [salaryRows, setSalaryRows] = useState([])
  const [dashboardData, setDashboardData] = useState(null)
  const [leaveTypes, setLeaveTypes] = useState([])
  const [employeeView, setEmployeeView] = useState('grid')
  const [attendanceStatus, setAttendanceStatus] = useState('semua')
  const [registrationStatus, setRegistrationStatus] = useState('pending')
  const [toast, setToast] = useState('')
  const [now, setNow] = useState(new Date())
  const [isReady, setIsReady] = useState(false)
  const [settings, setSettings] = useState(loadSettings)
  const [rightPanelOpen, setRightPanelOpen] = useState(() => {
    const savedSettings = loadSettings()

    return savedSettings.rightPanelDefaultOpen
  })

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    window.requestAnimationFrame(() => setIsReady(true))

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const restoreSession = async () => {
      if (!tokenStore.get()) {
        setAuthLoading(false)
        return
      }

      try {
        const user = await getSessionUser()
        setCurrentUser(user)
        setAuthLoading(false)
        loadData(user)
      } catch (error) {
        tokenStore.clear()
        setApiError(error.message)
        setAuthLoading(false)
      }
    }

    restoreSession()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function showToast(message) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2400)
  }

  function handleSettingsChange(nextSettings) {
    setSettings(nextSettings)
    saveSettings(nextSettings)

    if (!nextSettings.rightPanelDefaultOpen) {
      setRightPanelOpen(false)
    }
  }

  async function loadData(user = currentUser) {
    if (!user) {
      return
    }

    setDataLoading(true)
    setApiError('')

    try {
      const data = await loadWorklyData(user, query)

      setLeaveTypes(data.leaveTypes)
      setDashboardData(data.dashboardData)
      setEmployees(data.employees)
      setAttendance(data.attendance)
      setSalaryRows(data.salaryRows)
      setLeaveRequests(data.leaveRequests)
      setRegistrations(data.registrations)
    } catch (error) {
      setApiError(error.message)
      showToast(error.message)
    } finally {
      setDataLoading(false)
    }
  }

  const visibleNavigation = currentUser?.role === 'pegawai' ? employeeNavigation : navigation
  const activeNav = visibleNavigation.find((item) => item.id === activePage)
  const activeEmployees = employees.filter((employee) => employee.status === 'aktif')
  const pendingRegistrations = registrations.filter(
    (registration) => getRegistrationStatus(registration) === 'pending',
  )
  const totalPayroll = salaryRows.reduce(
    (sum, salary) =>
      sum +
      Number(salary.base_salary ?? salary.base ?? 0) +
      Number(salary.allowance ?? 0) +
      Number(salary.bonus ?? 0) -
      Number(salary.deduction ?? 0),
    0,
  )

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      [employee.name, employee.nik, employee.position, employee.department]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase()),
    )
  }, [employees, query])

  const filteredAttendance = useMemo(() => {
    return attendance.filter((item) => {
      return attendanceStatus === 'semua' || item.status === attendanceStatus
    })
  }, [attendance, attendanceStatus])

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((item) => {
      return registrationStatus === 'semua' || getRegistrationStatus(item) === registrationStatus
    })
  }, [registrationStatus, registrations])

  const handleLogin = async (credentials) => {
    setApiError('')

    try {
      const user = await login(credentials)
      setCurrentUser(user)
      setActivePage('dashboard')
      setAuthNotice('')
      loadData(user)
    } catch (error) {
      setApiError(error.message)
      throw error
    }
  }

  const handleRegister = async (payload) => {
    setApiError('')

    try {
      const response = await register(payload)
      setAuthMode('login')
      setAuthNotice(response.message)
    } catch (error) {
      setApiError(error.message)
      throw error
    }
  }

  const runAction = async (action, reloadUser = currentUser) => {
    try {
      const response = await action()
      showToast(response.message)
      await loadData(reloadUser)

      return response
    } catch (error) {
      showToast(error.message)
      return null
    }
  }

  const handleProfileUpdate = async (payload) => {
    const cleanPayload =
      payload instanceof FormData
        ? payload
        : Object.fromEntries(
            Object.entries(payload).filter(([, value]) => value !== undefined && value !== ''),
          )

    try {
      const response = await updateProfile(cleanPayload)
      setCurrentUser(response.data)
      showToast(response.message)
      await loadData(response.data)
    } catch (error) {
      showToast(error.message)
    }
  }

  const handleCreateLeave = async (payload) => {
    const leaveType = leaveTypes[0]

    if (!payload && !leaveType) {
      showToast('Jenis cuti belum tersedia.')
      return
    }

    const start = new Date()
    start.setDate(start.getDate() + 1)
    const date = start.toISOString().slice(0, 10)

    await runAction(() =>
      createLeave(
        payload || {
          leave_type_id: leaveType.id,
          start_date: date,
          end_date: date,
          reason: 'Pengajuan cuti dari frontend Workly.',
        },
      ),
    )
  }

  const handleReportExport = async (type, format) => {
    try {
      const blob = await exportReport(type, format)
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `laporan-${type}.${format === 'pdf' ? 'pdf' : 'xlsx'}`
      link.click()
      URL.revokeObjectURL(url)
      showToast('Laporan berhasil diunduh.')
    } catch (error) {
      showToast(error.message)
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
    } catch {
      // Token may already be invalid; local logout should still continue.
    }

    tokenStore.clear()
    setCurrentUser(null)
    setAuthMode('login')
  }

  const renderPage = () => {
    switch (activePage) {
      case 'employees':
        return (
          <EmployeesPage
            currentUser={currentUser}
            employees={filteredEmployees}
            onCreateEmployee={(payload) => runAction(() => createEmployee(payload))}
            onDisableEmployee={(id) => runAction(() => disableEmployee(id))}
            setEmployeeView={setEmployeeView}
            view={employeeView}
          />
        )
      case 'attendance':
        return (
          <AttendancePage
            activeStatus={attendanceStatus}
            attendance={filteredAttendance}
            currentUser={currentUser}
            now={now}
            onCheckIn={() => runAction(checkIn)}
            onCheckOut={() => runAction(checkOut)}
            onStatusChange={setAttendanceStatus}
          />
        )
      case 'leave':
        return (
          <LeavePage
            currentUser={currentUser}
            leaveTypes={leaveTypes}
            onApproveLeave={(id, status) => runAction(() => updateLeaveApproval(id, status))}
            onCreateLeave={handleCreateLeave}
            requests={leaveRequests}
          />
        )
      case 'salary':
        return (
          <SalaryPage
            employees={employees}
            onCreateSalary={currentUser.role === 'admin' ? (payload) => runAction(() => createSalary(payload)) : null}
            onExport={currentUser.role === 'admin' ? handleReportExport : null}
            salaries={salaryRows}
            totalPayroll={totalPayroll}
          />
        )
      case 'reports':
        return <ReportsPage onExport={handleReportExport} />
      case 'profile':
        return <ProfilePage onUpdate={handleProfileUpdate} user={currentUser} />
      case 'settings':
        return (
          <SettingsPage
            currentUser={currentUser}
            onLogout={handleLogout}
            onNavigate={setActivePage}
            onSettingsChange={handleSettingsChange}
            settings={settings}
          />
        )
      case 'registrations':
        return (
          <RegistrationsPage
            activeStatus={registrationStatus}
            onFilterChange={setRegistrationStatus}
            onStatusChange={(id, status) => runAction(() => updateRegistrationStatus(id, status))}
            registrations={filteredRegistrations}
          />
        )
      default:
        {
          const DashboardHome =
            currentUser.role === 'pegawai' ? EmployeeDashboardPage : AdminDashboardPage

          return (
            <DashboardHome
              attendance={attendance}
              currentUser={currentUser}
              dashboardData={dashboardData}
              employees={activeEmployees}
              leaves={leaveRequests}
              payroll={totalPayroll}
              registrations={pendingRegistrations}
              setActivePage={setActivePage}
            />
          )
        }
    }
  }

  if (authLoading) {
    return <BootScreen />
  }

  if (!currentUser) {
    return (
      <AuthPage
        error={apiError}
        mode={authMode}
        notice={authNotice}
        onLogin={handleLogin}
        onModeChange={setAuthMode}
        onRegister={handleRegister}
      />
    )
  }

  return (
    <DashboardLayout
      activeEmployees={activeEmployees}
      activeNav={activeNav}
      activePage={activePage}
      apiError={apiError}
      currentUser={currentUser}
      dataLoading={dataLoading}
      employees={employees}
      isReady={isReady}
      leaveRequests={leaveRequests}
      now={now}
      onLogout={handleLogout}
      onRegistrationApprove={(id, status) => runAction(() => updateRegistrationStatus(id, status))}
      onSearch={setQuery}
      onSetPage={setActivePage}
      pendingRegistrations={pendingRegistrations}
      query={query}
      rightPanelOpen={rightPanelOpen}
      settings={settings}
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      setRightPanelOpen={setRightPanelOpen}
      toast={toast}
      visibleNavigation={visibleNavigation}
    >
      {renderPage()}
    </DashboardLayout>
  )
}

export default App
