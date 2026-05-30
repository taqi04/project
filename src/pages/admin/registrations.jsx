import { Check, X } from 'lucide-react'
import DataTable from '../../components/DataTable'
import SegmentedControl from '../../components/SegmentedControl'
import StatusBadge from '../../components/StatusBadge'
import { getRegistrationEmployee, getRegistrationStatus } from '../../_utils/workly'

export default function RegistrationsPage({
  activeStatus,
  onFilterChange,
  onStatusChange,
  registrations,
}) {
  return (
    <div className="content-section">
      <div className="section-head with-tabs">
        <div>
          <h3>Registration Approval</h3>
          <p>Akun pegawai harus disetujui admin sebelum login</p>
        </div>
        <SegmentedControl
          active={activeStatus}
          items={[
            { id: 'pending', label: 'Pending' },
            { id: 'approved', label: 'Approved' },
            { id: 'rejected', label: 'Rejected' },
            { id: 'semua', label: 'Semua' },
          ]}
          onChange={onFilterChange}
        />
      </div>
      <DataTable
        columns={['Nama', 'Email', 'NIK', 'Departemen', 'Jabatan', 'Status', 'Aksi']}
        rows={registrations.map((item) => {
          const employee = getRegistrationEmployee(item)
          const status = getRegistrationStatus(item)

          return [
            item.name,
            item.email,
            employee.nik,
            employee.department,
            employee.position,
            <StatusBadge key={`${item.id}-status`} status={status} />,
            <div className="table-actions" key={`${item.id}-actions`}>
              <button disabled={status !== 'pending'} onClick={() => onStatusChange(item.id, 'approved')} type="button">
                <Check size={15} aria-hidden="true" />
              </button>
              <button disabled={status !== 'pending'} onClick={() => onStatusChange(item.id, 'rejected')} type="button">
                <X size={15} aria-hidden="true" />
              </button>
            </div>,
          ]
        })}
      />
    </div>
  )
}
