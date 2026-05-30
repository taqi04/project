export default function ShinyText({
  as: Tag = 'span',
  children,
  className = '',
  disabled = false,
  text,
}) {
  return (
    <Tag className={`shiny-text${disabled ? ' disabled' : ''}${className ? ` ${className}` : ''}`}>
      {text || children}
    </Tag>
  )
}
