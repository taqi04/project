export default function StatusBadge({ status }) {
  const labels = {
    aktif: 'Aktif',
    nonaktif: 'Nonaktif',
    hadir: 'Hadir',
    cuti: 'Cuti',
    tidak_hadir: 'Tidak hadir',
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
  }

  return <span className={`status-badge ${status}`}>{labels[status] ?? status}</span>
}
