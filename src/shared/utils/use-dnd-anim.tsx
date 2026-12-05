import { CSS_KEY__REDUCED_MOTION, useThemeService } from '@design-system'
import { type CSSObject, keyframes } from '@emotion/react'
import { faCaretDown, faCaretLeft, faCaretRight, faCaretUp } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { type ReactNode } from 'react'

type Direction = 'vertical' | 'horizontal'

export const useDndAnim = (direction: Direction) => {
  const { tokens } = useThemeService()

  const getCaretCss = (side: 'start' | 'end'): CSSObject => {
    const isStart = side === 'start'
    const caretKeyframes = keyframes({
      from: {
        translate: direction === 'vertical' ? `0 ${isStart ? '2px' : '-2px'}` : `${isStart ? '2px' : '-2px'} 0`,
        color: tokens.color['yellow-alpha-11'],
      },
      to: {
        translate: direction === 'vertical' ? `0 ${isStart ? '-2px' : '2px'}` : `${isStart ? '-2px' : '2px'} 0`,
        color: tokens.color['yellow-alpha-12'],
      },
    })
    return {
      position: 'absolute',
      top: direction === 'vertical' ? (isStart ? '-24px' : undefined) : '50%',
      bottom: direction === 'vertical' ? (isStart ? undefined : '-24px') : undefined,
      left: direction === 'horizontal' ? (isStart ? '-24px' : undefined) : '50%',
      right: direction === 'horizontal' ? (isStart ? undefined : '-24px') : undefined,
      transform: direction === 'vertical' ? 'translateX(-50%)' : 'translateY(-50%)',
      fontSize: '24px',
      animation: `${caretKeyframes} ${tokens.duration['xl']} ease-in-out infinite alternate`,
      [CSS_KEY__REDUCED_MOTION]: { animation: 'none' },
    }
  }

  const renderIcons = (dragging: boolean): ReactNode => {
    if (!dragging) return null

    const StartIcon = direction === 'vertical' ? faCaretUp : faCaretLeft
    const EndIcon = direction === 'vertical' ? faCaretDown : faCaretRight

    return (
      <>
        <FontAwesomeIcon aria-hidden icon={StartIcon} css={getCaretCss('start')} />
        <FontAwesomeIcon aria-hidden icon={EndIcon} css={getCaretCss('end')} />
      </>
    )
  }

  return { renderIcons }
}
