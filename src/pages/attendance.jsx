import { Check, LogOut } from 'lucide-react'
import DataTable from '../components/DataTable'
import SegmentedControl from '../components/SegmentedControl'
import StatusBadge from '../components/StatusBadge'
import AnimatedContent from '../components/effects/AnimatedContent'
import MagnetButton from '../components/effects/MagnetButton'
import ShinyText from '../components/effects/ShinyText'
import { formatTime, timeFormatter } from '../_utils/formatters'
import { getAttendanceName } from '../_utils/workly'

export default function AttendancePage({
  activeStatus,
  attendance,
  currentUser,
  now,
  onCheckIn,
  onCheckOut,
  onStatusChange,
}) {
  return (
    <div className="dashboard-grid compact-grid">
      <AnimatedContent as="section" className="check-card">
        <ShinyText>Online Attendance</ShinyText>
        <h2>{timeFormatter.format(now)}</h2>
        <p>21 Mei 2026</p>
        <div>
          <MagnetButton onClick={onCheckIn}>
            <Check size={16} aria-hidden="true" />
            Check-in
          </MagnetButton>
          <MagnetButton onClick={onCheckOut}>
            <LogOut size={16} aria-hidden="true" />
            Check-out
          </MagnetButton>
        </div>
      </AnimatedContent>
      <AnimatedContent as="section" className="content-section" delay={120}>
        <div className="section-head with-tabs">
          <h3>Attendance List</h3>
          <SegmentedControl
            active={activeStatus}
            items={[
              { id: 'semua', label: 'Semua' },
              { id: 'hadir', label: 'Hadir' },
              { id: 'cuti', label: 'Cuti' },
              { id: 'tidak_hadir', label: 'Tidak Hadir' },
            ]}
            onChange={onStatusChange}
          />
        </div>
        <DataTable
          columns={['Nama', 'Tanggal', 'Masuk', 'Pulang', 'Status']}
          rows={attendance.map((item) => [
            getAttendanceName(item, currentUser),
            item.date,
            formatTime(item.check_in_time || item.checkIn),
            formatTime(item.check_out_time || item.checkOut),
            <StatusBadge key={item.id} status={item.status} />,
          ])}
        />
      </AnimatedContent>
    </div>
  )
}
