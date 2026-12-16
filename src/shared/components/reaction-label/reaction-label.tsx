import { Image } from '@design-system'
import { type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import {
  GENSHIN_ELEMENT_COLORS,
  GENSHIN_REACTION_ELEMENTS,
  type GenshinElement,
  type GenshinElementReaction,
} from '../../data'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { IconLabel } from '../icon-label/icon-label'

export interface ReactionLabelProps {
  reaction: GenshinElementReaction
  size?: 'xs' | 'sm' | 'md'
  labelPos?: 'left' | 'right' | 'none'
  tooltip?: string
  className?: string
  style?: CSSProperties
}

export const ReactionLabel = (props: ReactionLabelProps) => {
  const { reaction, size, labelPos, tooltip, className, style } = props
  const { t } = useTranslation()
  const { getElementIcons } = useUserAssetsStore()
  const elementIcons = getElementIcons()
  const elements = GENSHIN_REACTION_ELEMENTS[reaction]
  const label = t(`genshin.reaction.${reaction}`)

  const positions = (() => {
    if (elements.length === 2) {
      return [
        { inset: 0, clipPath: 'inset(0 50% 0 0)' },
        { inset: 0, clipPath: 'inset(0 0 0 50%)' },
      ]
    }
    if (elements.length === 3) {
      return [
        { inset: 0, clipPath: 'inset(0 50% 0 0)' },
        { inset: 0, clipPath: 'inset(0 0 0 50%)' },
        { left: '20%', top: '20%', width: '60%', height: '60%' },
      ]
    }
    if (elements.length === 4) {
      return [
        { inset: 0, clipPath: 'inset(0 50% 50% 0)' },
        { inset: 0, clipPath: 'inset(0 0 50% 50%)' },
        { inset: 0, clipPath: 'inset(50% 50% 0 0)' },
        { inset: 0, clipPath: 'inset(50% 0 0 50%)' },
      ]
    }
    if (elements.length === 5) {
      return [
        { inset: 0, clipPath: 'inset(0 50% 50% 0)' },
        { inset: 0, clipPath: 'inset(0 0 50% 50%)' },
        { inset: 0, clipPath: 'inset(50% 50% 0 0)' },
        { inset: 0, clipPath: 'inset(50% 0 0 50%)' },
        { left: '20%', top: '20%', width: '60%', height: '60%' },
      ]
    }
    return []
  })()

  const renderElement = (element: GenshinElement, position: CSSProperties, key: string) => {
    return (
      <span key={key} aria-hidden className="flex-center absolute" style={position}>
        <span
          aria-hidden
          className="absolute inset-[-16%]"
          style={{
            backgroundImage: `radial-gradient(circle, ${GENSHIN_ELEMENT_COLORS[element].fg} 25%, transparent 60%)`,
          }}
        />
        <Image srcs={elementIcons[element]} className="size-[90%] brightness-0 invert" />
      </span>
    )
  }

  return (
    <IconLabel
      size={size}
      icon={
        <span aria-hidden className="relative size-full">
          {elements.map((element, index) => renderElement(element, positions[index], `${element}-${index}`))}
        </span>
      }
      label={label}
      labelPos={labelPos}
      tooltip={tooltip}
      className={className}
      style={style}
    />
  )
}
