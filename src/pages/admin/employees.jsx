import { useState } from 'react'
import { Grid3X3, List, X } from 'lucide-react'
import Avatar from '../../components/Avatar'
import DataTable from '../../components/DataTable'
import SegmentedControl from '../../components/SegmentedControl'
import StatusBadge from '../../components/StatusBadge'
import AnimatedContent from '../../components/effects/AnimatedContent'
import SpotlightCard from '../../components/effects/SpotlightCard'

export default function EmployeesPage({
  currentUser,
  employees,
  onCreateEmployee,
  onDisableEmployee,
  setEmployeeView,
  view,
}) {
  const today = new Date().toISOString().slice(0, 10)
  const emptyForm = {
    department: '',
    email: '',
    join_date: today,
    name: '',
    nik: '',
    password: 'password',
    phone: '',
    position: '',
    username: '',
  }
  const [form, setForm] = useState(emptyForm)

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onCreateEmployee({
      ...form,
      username: form.username || null,
      phone: form.phone || null,
      password: form.password || 'password',
      status: 'aktif',
      role: 'pegawai',
    })
    setForm(emptyForm)
  }

  const canDisableEmployee = (employee) =>
    employee.status === 'aktif' &&
    employee.user?.role !== 'admin' &&
    employee.id !== currentUser?.employee?.id

  return (
    <div className="stacked-page">
      <AnimatedContent as="section" className="content-section">
        <div className="section-head">
          <div>
            <h3>Tambah Pegawai</h3>
            <p>Akun pegawai langsung aktif dan bisa login setelah dibuat admin.</p>
          </div>
        </div>
        <form className="inline-form employee-form" onSubmit={handleSubmit}>
          <Input label="Nama" onChange={updateField} placeholder="Nama pegawai" value={form.name} name="name" />
          <Input label="Email" onChange={updateField} placeholder="pegawai@workly.test" value={form.email} name="email" type="email" />
          <Input label="Username" onChange={updateField} placeholder="username" value={form.username} name="username" required={false} />
          <Input label="NIK" onChange={updateField} placeholder="PGW002" value={form.nik} name="nik" />
          <Input label="Jabatan" onChange={updateField} placeholder="Staff Operasional" value={form.position} name="position" />
          <Input label="Departemen" onChange={updateField} placeholder="Operasional" value={form.department} name="department" />
          <Input label="No. HP" onChange={updateField} placeholder="0812..." value={form.phone} name="phone" required={false} />
          <Input label="Tanggal masuk" onChange={updateField} value={form.join_date} name="join_date" type="date" />
          <Input label="Password" minLength={8} onChange={updateField} value={form.password} name="password" type="password" />
          <button type="submit">Tambah Pegawai</button>
        </form>
      </AnimatedContent>

      <AnimatedContent as="section" className="content-section" delay={120}>
        <div className="section-head with-tabs">
          <div>
            <h3>Employee Directory</h3>
            <p>{employees.length} data ditemukan</p>
          </div>
          <SegmentedControl
            active={view}
            items={[
              { id: 'grid', label: 'Grid', icon: Grid3X3 },
              { id: 'table', label: 'Table', icon: List },
            ]}
            onChange={setEmployeeView}
          />
        </div>

        {view === 'grid' ? (
          <div className="employee-grid">
            {employees.map((employee) => (
              <SpotlightCard className="employee-card" key={employee.id}>
                <div className="employee-cover" style={{ '--accent': employee.accent || '#6c5ce7' }}>
                  <Avatar
                    accent={employee.accent || '#6c5ce7'}
                    name={employee.name}
                    src={employee.photo}
                  />
                </div>
                <h3>{employee.name}</h3>
                <p>{employee.position}</p>
                <div className="employee-meta">
                  <span>{employee.nik}</span>
                  <StatusBadge status={employee.status} />
                </div>
                <div className="card-actions">
                  <button disabled={!canDisableEmployee(employee)} onClick={() => onDisableEmployee(employee.id)} type="button">
                    Nonaktifkan
                  </button>
                </div>
              </SpotlightCard>
            ))}
          </div>
        ) : (
          <DataTable
            columns={['NIK', 'Nama', 'Jabatan', 'Departemen', 'Telepon', 'Status', 'Aksi']}
            rows={employees.map((employee) => [
              employee.nik,
              employee.name,
              employee.position,
              employee.department,
              employee.phone,
              <StatusBadge key={employee.id} status={employee.status} />,
              <div className="table-actions" key={`${employee.id}-employee-actions`}>
                <button disabled={!canDisableEmployee(employee)} onClick={() => onDisableEmployee(employee.id)} type="button">
                  <X size={15} aria-hidden="true" />
                </button>
              </div>,
            ])}
          />
        )}
      </AnimatedContent>
    </div>
  )
}

function Input({ label, name, onChange, required = true, type = 'text', value, ...props }) {
  return (
    <label>
      <span>{label}</span>
      <input
        {...props}
        name={name}
        onChange={(event) => onChange(name, event.target.value)}
        required={required}
        type={type}
        value={value}
      />
    </label>
  )
}
