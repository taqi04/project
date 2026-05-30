import { useRef } from 'react'

export default function MagnetButton({
  children,
  className = '',
  disabled = false,
  magnetStrength = 18,
  onClick,
  type = 'button',
  ...props
}) {
  const ref = useRef(null)

  const handleMove = (event) => {
    const node = ref.current

    if (!node || disabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) / magnetStrength
    const y = (event.clientY - rect.top - rect.height / 2) / magnetStrength

    node.style.setProperty('--magnet-x', `${x}px`)
    node.style.setProperty('--magnet-y', `${y}px`)
  }

  const reset = () => {
    const node = ref.current

    if (!node) {
      return
    }

    node.style.setProperty('--magnet-x', '0px')
    node.style.setProperty('--magnet-y', '0px')
  }

  return (
    <button
      {...props}
      className={`magnet-button${className ? ` ${className}` : ''}`}
      disabled={disabled}
      onClick={onClick}
      onMouseLeave={reset}
      onMouseMove={handleMove}
      ref={ref}
      type={type}
    >
      {children}
    </button>
  )
}
