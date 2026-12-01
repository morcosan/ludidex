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
    ? t('game.format.withRes', { element: t(`game.elements.${element}`) })
    : t(`game.elements.${element}`)

  return (
    <span role="img" aria-label={label} title={label} className={cx('relative block', className)} style={style}>
      {shielded && (
        <span className="absolute inset-[-16%]">
          <ShieldIcon
            strokeWidth={2}
            nonScalingStroke
            aria-hidden
            className="size-full"
            style={{ color: GENSHIN_ELEMENT_COLORS[element].fg }}
          />
        </span>
      )}

      <span
        aria-hidden
        className="absolute inset-[-20%]"
        style={{
          backgroundImage: `radial-gradient(circle, ${GENSHIN_ELEMENT_COLORS[element].fg} 25%, transparent 60%)`,
        }}
      />

      {element === 'physical' ? (
        <AxeIcon strokeWidth={0} aria-hidden className="fill-color-white size-full opacity-80 brightness-0 invert" />
      ) : element === 'dynamic' ? (
        <LoaderPinwheelIcon strokeWidth={1.5} aria-hidden className="size-full opacity-80 brightness-0 invert" />
      ) : (
        <Image srcs={elementIcons[element]} className="size-full opacity-80 brightness-0 invert" />
      )}
    </span>
  )
}
