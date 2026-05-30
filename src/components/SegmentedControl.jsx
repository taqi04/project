export default function SegmentedControl({ active, items, onChange }) {
  return (
    <div className="segmented-control">
      {items.map((item) => {
        const Icon = item.icon

        return (
          <button
            className={active === item.id ? 'active' : ''}
            key={item.id}
            onClick={() => onChange(item.id)}
            type="button"
          >
            {Icon && <Icon size={14} aria-hidden="true" />}
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
