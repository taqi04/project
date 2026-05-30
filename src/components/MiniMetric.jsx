import CountUpNumber from './effects/CountUpNumber'
import SpotlightCard from './effects/SpotlightCard'

export default function MiniMetric({ icon: Icon, label, value }) {
  return (
    <SpotlightCard className="mini-metric">
      <span>
        <Icon size={18} aria-hidden="true" />
      </span>
      <div>
        <strong><CountUpNumber value={value} /></strong>
        <p>{label}</p>
      </div>
    </SpotlightCard>
  )
}
