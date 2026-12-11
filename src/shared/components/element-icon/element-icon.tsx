import { Image } from '@design-system'
import { AxeIcon, LoaderPinwheelIcon, ShieldIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { GENSHIN_ELEMENT_COLORS, type GenshinElementType } from '../../data'
import { useUserAssetsStore } from '../../state/use-user-assets'

export interface ElementIconProps extends ReactProps {
  element: GenshinElementType
  shielded?: boolean
}

export const ElementIcon = (props: ElementIconProps) => {
  const { element, shielded, className, style } = props
  const { t } = useTranslation()
  const { getElementIcons } = useUserAssetsStore()
  const elementIcons = getElementIcons()
  const label = shielded
    ? t('genshin.format.withRes', { element: t(`genshin.element.${element}`) })
    : t(`genshin.element.${element}`)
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

  return (
    <span role="img" aria-label={label} title={label} className={cx('relative block', className)} style={style}>
      {/* SHIELD */}
      {shielded && (
        <span className="absolute inset-[-16%] translate-y-[-2%]">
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
          className="absolute inset-[-20%]"
          style={{
            backgroundImage: `radial-gradient(circle, ${GENSHIN_ELEMENT_COLORS[element].fg} 25%, transparent 60%)`,
          }}
        />
      )}

      {/* ICON */}
      {element === 'physical' ? (
        <AxeIcon strokeWidth={0} aria-hidden className="fill-color-white size-full opacity-80 brightness-0 invert" />
      ) : element === 'dynamic' ? (
        <LoaderPinwheelIcon strokeWidth={1.5} aria-hidden className="size-full opacity-80 brightness-0 invert" />
      ) : (
        <Image srcs={elementIcons[element]} className={cx('size-full brightness-0 invert', opacityClass)} />
      )}
    </span>
  )
}
