import { useState } from 'react'
import StatusBadge from '../components/StatusBadge'
import AnimatedContent from '../components/effects/AnimatedContent'
import SpotlightCard from '../components/effects/SpotlightCard'
import { formatDate } from '../_utils/formatters'
import { getLeaveTypeName } from '../_utils/workly'

export default function LeavePage({ currentUser, leaveTypes, onApproveLeave, onCreateLeave, requests }) {
  const isAdmin = currentUser?.role === 'admin'
  const [form, setForm] = useState({
    end_date: '',
    leave_type_id: '',
    reason: '',
    start_date: '',
  })
  const selectedLeaveType = form.leave_type_id || leaveTypes[0]?.id || ''

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onCreateLeave({
      ...form,
      leave_type_id: Number(selectedLeaveType),
    })
    setForm((current) => ({ ...current, end_date: '', reason: '', start_date: '' }))
  }

  return (
    <div className="stacked-page">
      {!isAdmin && (
        <AnimatedContent as="section" className="content-section">
          <div className="section-head">
            <div>
              <h3>Ajukan Cuti</h3>
              <p>Pengajuan akan masuk ke admin untuk approval.</p>
            </div>
          </div>
          <form className="inline-form leave-form" onSubmit={handleSubmit}>
            <label>
              <span>Jenis cuti</span>
              <select onChange={(event) => updateField('leave_type_id', event.target.value)} required value={selectedLeaveType}>
                {leaveTypes.map((type) => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Mulai</span>
              <input onChange={(event) => updateField('start_date', event.target.value)} required type="date" value={form.start_date} />
            </label>
            <label>
              <span>Selesai</span>
              <input onChange={(event) => updateField('end_date', event.target.value)} required type="date" value={form.end_date} />
            </label>
            <label className="wide-field">
              <span>Alasan</span>
              <input onChange={(event) => updateField('reason', event.target.value)} placeholder="Tulis alasan cuti" required value={form.reason} />
            </label>
            <button type="submit">Kirim Cuti</button>
          </form>
        </AnimatedContent>
      )}

      <AnimatedContent as="section" className="content-section" delay={110}>
        <div className="section-head">
          <div>
            <h3>Leave Requests</h3>
            <p>{requests.length} pengajuan ditemukan</p>
          </div>
        </div>
        <div className="feature-cards">
          {requests.map((request) => (
            <SpotlightCard className="leave-card" key={request.id}>
              <StatusBadge status={request.status} />
              <h3>{request.employee?.name || request.name || 'Pengajuan Saya'}</h3>
              <p>{getLeaveTypeName(request)}</p>
              <strong>{request.range || `${formatDate(request.start_date)} - ${formatDate(request.end_date)}`}</strong>
              <span>{request.total_days || request.days || 1} hari</span>
              {isAdmin && request.status === 'pending' && (
                <div className="card-actions">
                  <button onClick={() => onApproveLeave(request.id, 'approved')} type="button">Approve</button>
                  <button onClick={() => onApproveLeave(request.id, 'rejected')} type="button">Reject</button>
                </div>
              )}
            </SpotlightCard>
          ))}
          {requests.length === 0 && <div className="empty-state">Data tidak ditemukan.</div>}
        </div>
      </AnimatedContent>
    </div>
  )
}
