import { useEffect, useRef, useState } from 'react'

export default function AnimatedContent({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  distance = 22,
  direction = 'up',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current

    if (!node) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      className={`animated-content${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      ref={ref}
      style={{
        '--animated-delay': `${delay}ms`,
        '--animated-distance': `${direction === 'left' ? -distance : distance}px`,
      }}
    >
      {children}
    </Tag>
  )
}
