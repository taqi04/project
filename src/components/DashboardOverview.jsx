import { Banknote, CalendarCheck, ChevronRight, ClipboardList, Clock3, Sparkles, UserPlus, UsersRound } from 'lucide-react'
import DataTable from './DataTable'
import FeatureCard from './FeatureCard'
import MiniMetric from './MiniMetric'
import StatusBadge from './StatusBadge'
import AnimatedContent from './effects/AnimatedContent'
import MagnetButton from './effects/MagnetButton'
import ShinyText from './effects/ShinyText'
import { rupiah, formatTime } from '../_utils/formatters'
import { getAttendanceDepartment, getAttendanceName } from '../_utils/workly'

export default function DashboardOverview({
  attendance,
  currentUser,
  dashboardData,
  employees,
  leaves,
  payroll,
  registrations,
  role,
  setActivePage,
}) {
  const presentToday =
    dashboardData?.today_attendances ??
    attendance.filter((item) => item.status === 'hadir').length
  const activeLeaves =
    dashboardData?.employees_on_leave ??
    leaves.filter((item) => item.status === 'approved').length
  const isEmployee = role === 'pegawai'
  const employeeSalary = payroll || 0

  return (
    <div className="dashboard-grid">
      <AnimatedContent as="section" className="hero-card hero-card-upgraded">
        <div>
          <ShinyText>{isEmployee ? 'Employee Workspace' : 'Human Resource'}</ShinyText>
          <h2>
            {isEmployee
              ? 'Pantau absensi, cuti, dan slip gaji pribadi dengan mudah.'
              : 'Kelola tim, absensi, gaji, dan cuti dalam satu dashboard.'}
          </h2>
          <p>Ringkas, cepat, dan siap dipakai untuk monitoring operasional harian.</p>
          <div className="hero-pills">
            <small>Realtime attendance</small>
            <small>Approval ready</small>
            <small>Payroll summary</small>
          </div>
          <MagnetButton className="hero-action" onClick={() => setActivePage('attendance')}>
            Check Now
            <ChevronRight size={16} aria-hidden="true" />
          </MagnetButton>
        </div>
        <div className="hero-art">
          <Sparkles size={34} aria-hidden="true" />
        </div>
      </AnimatedContent>

      <AnimatedContent as="section" className="mini-metrics" delay={90}>
        <MiniMetric icon={UsersRound} label={isEmployee ? 'Status Hari Ini' : 'Pegawai Aktif'} value={isEmployee ? dashboardData?.today_attendance_status || '-' : employees.length} />
        <MiniMetric icon={Clock3} label="Hadir Hari Ini" value={presentToday} />
        <MiniMetric icon={ClipboardList} label={isEmployee ? 'Sisa Cuti' : 'Cuti Aktif'} value={isEmployee ? dashboardData?.remaining_leave_quota ?? 0 : activeLeaves} />
        <MiniMetric icon={isEmployee ? Banknote : UserPlus} label={isEmployee ? 'Gaji Saya' : 'Registrasi'} value={isEmployee ? rupiah.format(employeeSalary) : registrations.length} />
      </AnimatedContent>

      <AnimatedContent as="section" className="content-section" delay={140}>
        <div className="section-head">
          <h3>{isEmployee ? 'Akses Cepat' : 'Continue Monitoring'}</h3>
          <button onClick={() => setActivePage(isEmployee ? 'attendance' : 'employees')} type="button">
            See all
          </button>
        </div>
        <div className="feature-cards">
          <FeatureCard
            accent="#ff9f43"
            description={isEmployee ? 'Lihat status hadir dan riwayat absensi.' : 'Pantau kehadiran dan cuti tim hari ini.'}
            icon={CalendarCheck}
            label="Absensi"
            onClick={() => setActivePage('attendance')}
            title={isEmployee ? 'Absensi Saya' : 'Rekap Kehadiran'}
          />
          <FeatureCard
            accent="#6c5ce7"
            description={isEmployee ? 'Ajukan cuti dan pantau status approval.' : 'Tinjau pengajuan yang menunggu keputusan.'}
            icon={isEmployee ? ClipboardList : UserPlus}
            label={isEmployee ? 'Cuti' : 'Approval'}
            onClick={() => setActivePage(isEmployee ? 'leave' : 'registrations')}
            title={isEmployee ? 'Pengajuan Cuti' : 'Approval Pegawai'}
          />
          <FeatureCard
            accent="#00b894"
            description={isEmployee ? 'Cek ringkasan gaji pribadi.' : 'Kelola rekap payroll bulanan.'}
            icon={Banknote}
            label="Payroll"
            onClick={() => setActivePage('salary')}
            title={rupiah.format(payroll)}
          />
        </div>
      </AnimatedContent>

      <AnimatedContent as="section" className="content-section" delay={190}>
        <div className="section-head">
          <h3>{isEmployee ? 'Riwayat Absensi Saya' : 'Your Attendance'}</h3>
          <button onClick={() => setActivePage('attendance')} type="button">See all</button>
        </div>
        <DataTable
          columns={['Nama', 'Departemen', 'Masuk', 'Pulang', 'Status']}
          rows={attendance.slice(0, 5).map((item) => [
            getAttendanceName(item, currentUser),
            getAttendanceDepartment(item, currentUser),
            formatTime(item.check_in_time || item.checkIn),
            formatTime(item.check_out_time || item.checkOut),
            <StatusBadge key={item.id} status={item.status} />,
          ])}
        />
      </AnimatedContent>
    </div>
  )
}
