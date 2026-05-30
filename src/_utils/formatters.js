export const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export const timeFormatter = new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

export function formatDate(value) {
  return value ? String(value).slice(0, 10) : '-'
}

export function formatTime(value) {
  return value || '-'
}
