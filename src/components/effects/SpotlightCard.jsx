export default function SpotlightCard({
  as: Tag = 'article',
  children,
  className = '',
  ...props
}) {
  return (
    <Tag
      {...props}
      className={`spotlight-card${className ? ` ${className}` : ''}`}
    >
      {children}
    </Tag>
  )
}
