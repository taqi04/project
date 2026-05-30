import { useState } from 'react'
import { Download } from 'lucide-react'
import DataTable from '../components/DataTable'
import AnimatedContent from '../components/effects/AnimatedContent'
import MagnetButton from '../components/effects/MagnetButton'
import { rupiah } from '../_utils/formatters'

export default function SalaryPage({ employees, onCreateSalary, onExport, salaries, totalPayroll }) {
  const payableEmployees = employees.filter((employee) => employee.user?.role !== 'admin')
  const [form, setForm] = useState({
    allowance: 0,
    base_salary: '',
    bonus: 0,
    deduction: 0,
    employee_id: payableEmployees[0]?.id || '',
    month: new Date().getMonth() + 1,
    note: '',
    year: new Date().getFullYear(),
  })
  const selectedEmployee = form.employee_id || payableEmployees[0]?.id || ''

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onCreateSalary({
      ...form,
      allowance: Number(form.allowance || 0),
      base_salary: Number(form.base_salary || 0),
      bonus: Number(form.bonus || 0),
      deduction: Number(form.deduction || 0),
      employee_id: Number(selectedEmployee),
      month: Number(form.month),
      year: Number(form.year),
    })
    setForm((current) => ({
      ...current,
      allowance: 0,
      base_salary: '',
      bonus: 0,
      deduction: 0,
      note: '',
    }))
  }

  return (
    <div className="stacked-page">
      {onCreateSalary && (
        <AnimatedContent as="section" className="content-section">
          <div className="section-head">
            <div>
              <h3>Input Gaji</h3>
              <p>Total dihitung otomatis oleh backend.</p>
            </div>
          </div>
          <form className="inline-form salary-form" onSubmit={handleSubmit}>
            <label>
              <span>Pegawai</span>
              <select onChange={(event) => updateField('employee_id', event.target.value)} required value={selectedEmployee}>
                {payableEmployees.map((employee) => (
                  <option key={employee.id} value={employee.id}>{employee.name}</option>
                ))}
              </select>
            </label>
            <Input label="Bulan" max="12" min="1" name="month" onChange={updateField} type="number" value={form.month} />
            <Input label="Tahun" min="2000" name="year" onChange={updateField} type="number" value={form.year} />
            <Input label="Gaji pokok" min="0" name="base_salary" onChange={updateField} placeholder="5000000" type="number" value={form.base_salary} />
            <Input label="Tunjangan" min="0" name="allowance" onChange={updateField} type="number" value={form.allowance} />
            <Input label="Bonus" min="0" name="bonus" onChange={updateField} type="number" value={form.bonus} />
            <Input label="Potongan" min="0" name="deduction" onChange={updateField} type="number" value={form.deduction} />
            <Input label="Catatan" name="note" onChange={updateField} placeholder="Opsional" required={false} value={form.note} />
            <MagnetButton disabled={!selectedEmployee} type="submit">Simpan Gaji</MagnetButton>
          </form>
        </AnimatedContent>
      )}

      <AnimatedContent as="section" className="content-section" delay={120}>
        <div className="section-head">
          <div>
            <h3>Payroll Summary</h3>
            <p>{rupiah.format(totalPayroll)} total bulan Mei</p>
          </div>
          {onExport && (
            <MagnetButton onClick={() => onExport('salaries', 'xlsx')}>
              <Download size={15} aria-hidden="true" />
              Export
            </MagnetButton>
          )}
        </div>
        <DataTable
          columns={['Nama', 'Periode', 'Gaji Pokok', 'Tunjangan', 'Bonus', 'Potongan', 'Total']}
          rows={salaries.map((salary) => [
            salary.employee?.name || salary.name || 'Pegawai',
            salary.month && salary.year ? `${salary.month}/${salary.year}` : salary.month || '-',
            rupiah.format(Number(salary.base_salary ?? salary.base ?? 0)),
            rupiah.format(Number(salary.allowance ?? 0)),
            rupiah.format(Number(salary.bonus ?? 0)),
            rupiah.format(Number(salary.deduction ?? 0)),
            rupiah.format(
              Number(
                salary.total_salary ??
                  Number(salary.base_salary ?? salary.base ?? 0) +
                    Number(salary.allowance ?? 0) +
                    Number(salary.bonus ?? 0) -
                    Number(salary.deduction ?? 0),
              ),
            ),
          ])}
        />
      </AnimatedContent>
    </div>
  )
}

function Input({ label, name, onChange, required = true, type = 'text', value, ...props }) {
  return (
    <label>
      <span>{label}</span>
      <input {...props} onChange={(event) => onChange(name, event.target.value)} required={required} type={type} value={value} />
    </label>
  )
}
