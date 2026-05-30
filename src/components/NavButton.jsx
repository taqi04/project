export default function NavButton({ active, badge, item, onClick }) {
  const Icon = item.icon

  return (
    <button className={active ? 'active' : ''} onClick={onClick} type="button">
      <Icon size={16} aria-hidden="true" />
      {item.label}
      {badge && <b>{badge}</b>}
    </button>
  )
}
