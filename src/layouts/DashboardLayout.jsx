import {
  Bell,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileSpreadsheet,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  UserPlus,
} from 'lucide-react'
import Avatar from '../components/Avatar'
import NavButton from '../components/NavButton'
import StatusBadge from '../components/StatusBadge'
import SpotlightCard from '../components/effects/SpotlightCard'
import ShinyText from '../components/effects/ShinyText'
import { getPageTitle, getRegistrationEmployee } from '../_utils/workly'

export default function DashboardLayout({
  activeEmployees,
  activeNav,
  activePage,
  apiError,
  children,
  currentUser,
  dataLoading,
  employees,
  isReady,
  leaveRequests,
  now,
  onLogout,
  onRegistrationApprove,
  onSearch,
  onSetPage,
  pendingRegistrations,
  query,
  rightPanelOpen,
  settings,
  sidebarOpen,
  setSidebarOpen,
  setRightPanelOpen,
  toast,
  visibleNavigation,
}) {
  const workspaceClasses = [
    'workspace',
    isReady ? 'is-ready' : '',
    settings?.motionMode === 'light' ? 'motion-light' : '',
    settings?.density === 'compact' ? 'density-compact' : '',
    settings?.cardHighlight === false ? 'no-card-highlight' : '',
  ]
    .filter(Boolean)
    .join(' ')
  const greeting = getTimeGreeting(now)
  const roleLabel = currentUser.role === 'admin' ? 'Admin' : 'Pegawai'

  return (
    <div className={workspaceClasses}>
      {sidebarOpen && (
        <button
          aria-label="Tutup menu"
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
          type="button"
        />
      )}

      <div className={rightPanelOpen ? 'app-frame' : 'app-frame right-panel-collapsed'}>
        <aside className={sidebarOpen ? 'sidebar open' : 'sidebar'}>
          <div className="brand">
            <span className="brand-mark">
              <ShieldCheck size={18} aria-hidden="true" />
            </span>
            <strong>Workly</strong>
          </div>

          <nav className="sidebar-nav" aria-label="Menu Workly">
            <small>Overview</small>
            {visibleNavigation.slice(0, currentUser.role === 'admin' ? 5 : 3).map((item) => (
              <NavButton
                active={activePage === item.id}
                item={item}
                key={item.id}
                onClick={() => {
                  onSetPage(item.id)
                  setSidebarOpen(false)
                }}
              />
            ))}

            <small>Management</small>
            {visibleNavigation.slice(currentUser.role === 'admin' ? 5 : 3).map((item) => (
              <NavButton
                active={activePage === item.id}
                badge={
                  item.id === 'registrations' && pendingRegistrations.length > 0
                    ? pendingRegistrations.length
                    : null
                }
                item={item}
                key={item.id}
                onClick={() => {
                  onSetPage(item.id)
                  setSidebarOpen(false)
                }}
              />
            ))}
          </nav>

          <div className="sidebar-people">
            <small>Team</small>
            {activeEmployees.slice(0, 3).map((employee) => (
              <div className="mini-person" key={employee.id}>
                <Avatar accent={employee.accent} name={employee.name} src={employee.photo} />
                <div>
                  <strong>{employee.name}</strong>
                  <span>{employee.department}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="sidebar-footer">
            <button onClick={() => onSetPage('settings')} type="button">
              <Settings size={16} aria-hidden="true" />
              Setting
            </button>
            <button onClick={onLogout} type="button">
              <LogOut size={16} aria-hidden="true" />
              Logout
            </button>
          </div>
        </aside>

        <main className="main-panel">
          <header className="topbar">
            <button
              className="menu-button"
              onClick={() => setSidebarOpen(true)}
              type="button"
            >
              <Menu size={19} aria-hidden="true" />
            </button>

            <label className="search-box">
              <Search size={16} aria-hidden="true" />
              <input
                onChange={(event) => onSearch(event.target.value)}
                placeholder="Search employee, attendance..."
                type="search"
                value={query}
              />
            </label>

            <div className="topbar-actions">
              <button
                onClick={() => onSetPage(currentUser.role === 'admin' ? 'reports' : 'salary')}
                type="button"
              >
                <FileSpreadsheet size={17} aria-hidden="true" />
              </button>
              <button
                onClick={() => onSetPage(currentUser.role === 'admin' ? 'registrations' : 'leave')}
                type="button"
              >
                <Bell size={17} aria-hidden="true" />
                {currentUser.role === 'admin' && pendingRegistrations.length > 0 && (
                  <span>{pendingRegistrations.length}</span>
                )}
              </button>
              <div className="profile-chip">
                <Avatar
                  accent={currentUser.accent || '#6c5ce7'}
                  name={currentUser.name}
                  src={currentUser.employee?.photo}
                />
                <div>
                  <strong>{currentUser.name}</strong>
                  <span>{currentUser.employee?.position || currentUser.role}</span>
                </div>
              </div>
            </div>
          </header>

          <div className="page-title">
            <p>{activeNav?.label ?? 'Dashboard'}</p>
            <h1>{getPageTitle(activePage)}</h1>
          </div>

          {apiError && <div className="auth-notice error app-alert">{apiError}</div>}
          {dataLoading && <div className="loading-strip">Memuat data dashboard...</div>}
          {children}
        </main>

        <button
          aria-label={rightPanelOpen ? 'Tutup ringkasan kanan' : 'Buka ringkasan kanan'}
          aria-expanded={rightPanelOpen}
          className="right-panel-toggle"
          onClick={() => setRightPanelOpen((isOpen) => !isOpen)}
          type="button"
        >
          {rightPanelOpen ? (
            <ChevronRight size={18} aria-hidden="true" />
          ) : (
            <ChevronLeft size={18} aria-hidden="true" />
          )}
        </button>

        <aside aria-hidden={!rightPanelOpen} className="right-panel">
          <SpotlightCard className="stat-card profile-stat">
            <div className="more-dot">...</div>
            <div className="ring-avatar">
              <Avatar
                accent={currentUser.accent || '#6c5ce7'}
                name={currentUser.name}
                src={currentUser.employee?.photo}
              />
              <span>
                {employees.length
                  ? Math.round((activeEmployees.length / employees.length) * 100)
                  : 0}
                %
              </span>
            </div>
            <h2>{greeting} {roleLabel}</h2>
            <p>
              {currentUser.role === 'admin'
                ? 'Monitor tim Workly hari ini'
                : 'Pantau aktivitas kerja pribadi'}
            </p>
          </SpotlightCard>

          <SpotlightCard className="stat-card">
            <div className="section-row">
              <h3><ShinyText>Statistic</ShinyText></h3>
              <span>May 2026</span>
            </div>
            <div className="bar-chart" aria-hidden="true">
              <i style={{ '--h': '32%' }} />
              <i style={{ '--h': '58%' }} />
              <i style={{ '--h': '40%' }} />
              <i style={{ '--h': '76%' }} />
              <i style={{ '--h': '45%' }} />
            </div>
            <div className="chart-labels">
              <span>1-10</span>
              <span>11-20</span>
              <span>21-30</span>
            </div>
          </SpotlightCard>

          {currentUser.role === 'admin' ? (
            <SpotlightCard className="stat-card">
              <div className="section-row">
                <h3>Pending Approval</h3>
                <button onClick={() => onSetPage('registrations')} type="button">
                  <UserPlus size={15} aria-hidden="true" />
                </button>
              </div>
              <div className="mentor-list">
                {pendingRegistrations.slice(0, 3).map((registration) => (
                  <div className="mentor-item" key={registration.id}>
                    <Avatar accent="#6c5ce7" name={registration.name} />
                    <div>
                      <strong>{registration.name}</strong>
                      <span>{getRegistrationEmployee(registration).department || '-'}</span>
                    </div>
                    <button
                      onClick={() => onRegistrationApprove(registration.id, 'approved')}
                      type="button"
                    >
                      Approve
                    </button>
                  </div>
                ))}
                {pendingRegistrations.length === 0 && (
                  <div className="empty-small">Tidak ada pending approval.</div>
                )}
              </div>
            </SpotlightCard>
          ) : (
            <SpotlightCard className="stat-card">
              <div className="section-row">
                <h3>Aktivitas Saya</h3>
                <button onClick={() => onSetPage('leave')} type="button">
                  <ClipboardList size={15} aria-hidden="true" />
                </button>
              </div>
              <div className="mentor-list">
                {leaveRequests.slice(0, 3).map((leave) => (
                  <div className="mentor-item" key={leave.id}>
                    <Avatar accent="#6c5ce7" name={leave.leave_type?.name || 'Cuti'} />
                    <div>
                      <strong>{leave.leave_type?.name || 'Pengajuan cuti'}</strong>
                      <span>{leave.status}</span>
                    </div>
                    <StatusBadge status={leave.status} />
                  </div>
                ))}
                {leaveRequests.length === 0 && (
                  <div className="empty-small">Belum ada pengajuan cuti.</div>
                )}
              </div>
            </SpotlightCard>
          )}
        </aside>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

function getTimeGreeting(date = new Date()) {
  const hour = date.getHours()

  if (hour >= 4 && hour < 11) {
    return 'Selamat Pagi'
  }

  if (hour >= 11 && hour < 15) {
    return 'Selamat Siang'
  }

  if (hour >= 15 && hour < 18) {
    return 'Selamat Sore'
  }

  return 'Selamat Malam'
}
