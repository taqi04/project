import SpotlightCard from './effects/SpotlightCard'

export default function FeatureCard({ accent, description, icon: Icon, label, onClick, title }) {
  return (
    <SpotlightCard as="button" className="feature-card" onClick={onClick} type="button">
      <div className="feature-card-top">
        <div className="feature-art" style={{ '--accent': accent }}>
          <Icon size={22} aria-hidden="true" />
        </div>
        <span>{label}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </SpotlightCard>
  )
}
