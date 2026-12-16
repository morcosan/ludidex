import { Image } from '@design-system'
import { AxeIcon, LoaderPinwheelIcon, ShieldIcon } from 'lucide-react'
import { type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { GENSHIN_ELEMENT_COLORS, type GenshinElementType } from '../../data'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { IconLabel } from '../icon-label/icon-label'

export interface ElementLabelProps {
  element: GenshinElementType
  shielded?: boolean
  size?: 'xs' | 'sm' | 'md'
  labelPos?: 'left' | 'right' | 'none'
  tooltip?: string
  className?: string
  style?: CSSProperties
}

export const ElementLabel = (props: ElementLabelProps) => {
  const { element, shielded, size = 'md', labelPos, tooltip, className, style } = props
  const { t } = useTranslation()
  const { getElementIcons } = useUserAssetsStore()
  const elementIcons = getElementIcons()
  const label = t(`genshin.element.${element}`)
  const opacityClass = (() => {
    if (element === 'anemo') return 'opacity-85'
    if (element === 'geo') return 'opacity-90'
    if (element === 'electro') return 'opacity-70'
    if (element === 'dendro') return 'opacity-85'
    if (element === 'hydro') return 'opacity-65'
    if (element === 'pyro') return 'opacity-70'
    if (element === 'cryo') return 'opacity-100'
    return 'opacity-90'
  })()
  const sizeClasses = {
    xs: { icon: shielded ? 'size-xs-4' : 'size-xs-5', glow: 'inset-[-3px]', shield: '-inset-px' },
    sm: { icon: shielded ? 'size-xs-5' : 'size-xs-6', glow: 'inset-[-3px]', shield: '-inset-px' },
    md: { icon: shielded ? 'size-xs-7' : 'size-xs-8', glow: 'inset-[-3px]', shield: '-inset-px' },
  }

  return (
    <IconLabel
      size={size}
      icon={
        <>
          {/* SHIELD */}
          {shielded && (
            <span className={cx('absolute translate-y-[-2%]', sizeClasses[size].shield)}>
              <ShieldIcon
                strokeWidth={2}
                nonScalingStroke
                aria-hidden
                className="size-full"
                style={{ color: GENSHIN_ELEMENT_COLORS[element].fg, fill: GENSHIN_ELEMENT_COLORS[element].fg }}
              />
            </span>
          )}

          {/* GLOW */}
          {!shielded && (
            <span
              aria-hidden
              className={cx('absolute', sizeClasses[size].glow)}
              style={{
                backgroundImage: `radial-gradient(circle, ${GENSHIN_ELEMENT_COLORS[element].fg} 25%, transparent 60%)`,
              }}
            />
          )}

          {/* ICON */}
          {element === 'physical' ? (
            <AxeIcon
              strokeWidth={0}
              aria-hidden
              className={cx('fill-color-white opacity-80 brightness-0 invert', sizeClasses[size].icon)}
            />
          ) : element === 'dynamic' ? (
            <LoaderPinwheelIcon
              strokeWidth={1.5}
              aria-hidden
              className={cx('opacity-80 brightness-0 invert', sizeClasses[size].icon)}
            />
          ) : (
            <Image
              srcs={elementIcons[element]}
              className={cx('brightness-0 invert', sizeClasses[size].icon, opacityClass)}
            />
          )}
        </>
      }
      label={label}
      labelPos={labelPos}
      tooltip={tooltip}
      className={className}
      style={style}
    />
  )
}
