import { Image } from '@design-system'
import { GlobeIcon } from 'lucide-react'
import { type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { type GenshinNation } from '../../data'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { IconLabel } from '../icon-label/icon-label'

export interface NationLabelProps {
  nation: GenshinNation
  size?: 'xs' | 'sm' | 'md'
  labelPos?: 'left' | 'right' | 'none'
  tooltip?: string
  className?: string
  style?: CSSProperties
}

export const NationLabel = (props: NationLabelProps) => {
  const { nation, size, labelPos, tooltip, className, style } = props
  const { t } = useTranslation()
  const { getNationIcons } = useUserAssetsStore()
  const nationIcons = getNationIcons()
  const label = t(`genshin.nation.${nation}`)

  return (
    <IconLabel
      size={size}
      icon={
        nation === 'other' ? (
          <GlobeIcon strokeWidth={1.8} aria-hidden className="text-color-text-subtle size-[80%]" />
        ) : (
          <Image srcs={nationIcons[nation]} className="size-full brightness-40" />
        )
      }
      label={label}
      labelPos={labelPos}
      tooltip={tooltip}
      className={className}
      style={style}
    />
  )
}
