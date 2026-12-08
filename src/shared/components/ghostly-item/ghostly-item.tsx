import { type CSSObject, keyframes } from '@emotion/react'
import { useEffect, useEffectEvent } from 'react'

export interface GhostlyItemProps extends ReactProps<HTMLDivElement> {
  duration?: number
  onTimeout?: () => void
}

export const GhostlyItem = (props: GhostlyItemProps) => {
  const { duration = 5000, className, style, children, onTimeout, ref } = props
  const handleTimeout = useEffectEvent(() => onTimeout?.())

  const fadeOut = keyframes({
    from: { opacity: 1 },
    to: { opacity: 0 },
  })
  const fadeCss: CSSObject = {
    animation: `${fadeOut} ${duration}ms ease-in forwards`,
  }

  useEffect(() => {
    const timeoutId = setTimeout(handleTimeout, duration)
    return () => clearTimeout(timeoutId)
  }, [duration])

  return (
    <div ref={ref} css={fadeCss} className={className} style={style}>
      {children}
    </div>
  )
}
