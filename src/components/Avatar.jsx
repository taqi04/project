export default function Avatar({ accent = '#6c5ce7', name = '-', src = '' }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')

  return (
    <span className="avatar" style={{ '--accent': accent }}>
      {src ? <img alt={name} src={src} /> : initials}
    </span>
  )
}
