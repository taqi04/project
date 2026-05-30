import { useEffect, useState } from 'react'

export default function CountUpNumber({ duration = 760, format, value }) {
  const numericValue = Number(value)
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!Number.isFinite(numericValue)) {
      return undefined
    }

    let frameId = 0
    let startedAt = 0

    const tick = (time) => {
      if (!startedAt) {
        startedAt = time
      }

      const progress = Math.min((time - startedAt) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setDisplayValue(Math.round(numericValue * eased))

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frameId)
  }, [duration, numericValue])

  if (!Number.isFinite(numericValue)) {
    return value
  }

  return format ? format(displayValue) : displayValue
}
