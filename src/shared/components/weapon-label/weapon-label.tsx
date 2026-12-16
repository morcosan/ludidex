import { Image } from '@design-system'
import { type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { type GenshinWeaponType } from '../../data'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { IconLabel } from '../icon-label/icon-label'

export interface WeaponLabelProps {
  weapon: GenshinWeaponType
  size?: 'xs' | 'sm' | 'md'
  labelPos?: 'left' | 'right' | 'none'
  tooltip?: string
  className?: string
  style?: CSSProperties
}

export const WeaponLabel = (props: WeaponLabelProps) => {
  const { weapon, size, labelPos, tooltip, className, style } = props
  const { t } = useTranslation()
  const { getWeaponIcons } = useUserAssetsStore()
  const weaponIcons = getWeaponIcons()
  const label = t(`genshin.weapon.${weapon}`)

  return (
    <IconLabel
      size={size}
      icon={<Image srcs={weaponIcons[weapon]} className="size-full brightness-90" />}
      label={label}
      labelPos={labelPos}
      tooltip={tooltip}
      className={className}
      style={style}
    />
  )
}
