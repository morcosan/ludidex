import { faExplosion } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { HeartPlusIcon, RocketIcon, ShieldCheckIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import {
  GENSHIN_ELEMENT_REACTIONS,
  GENSHIN_ELEMENTS,
  GENSHIN_WEAPON_TYPES,
  type GenshinElement,
  type GenshinElementReaction,
  type GenshinEnemyWeakness,
  type GenshinWeaponType,
} from '../../data'
import { ElementLabel } from '../element-label/element-label'
import { IconLabel, type IconLabelBaseProps } from '../icon-label/icon-label'
import { ReactionLabel } from '../reaction-label/reaction-label'
import { WeaponLabel } from '../weapon-label/weapon-label'

export interface WeaknessLabelProps extends IconLabelBaseProps {
  weakness: GenshinEnemyWeakness
}

export const WeaknessLabel = (props: WeaknessLabelProps) => {
  const { weakness, size = 'md', labelPos, tooltip, className, style } = props
  const { t } = useTranslation()
  const innerProps = { size, labelPos, tooltip, className, style }
  const sizeClasses = {
    xs: 'size-xs-5 text-size-xs text-color-text-subtle',
    sm: 'size-xs-6 text-size-sm text-color-text-subtle',
    md: 'size-xs-8 text-size-md text-color-text-subtle',
  }

  const isElement = (value: GenshinEnemyWeakness): value is GenshinElement => {
    return GENSHIN_ELEMENTS.includes(value as GenshinElement)
  }
  const isWeaponType = (value: GenshinEnemyWeakness): value is GenshinWeaponType => {
    return GENSHIN_WEAPON_TYPES.includes(value as GenshinWeaponType)
  }
  const isReaction = (value: GenshinEnemyWeakness): value is GenshinElementReaction => {
    return GENSHIN_ELEMENT_REACTIONS.includes(value as GenshinElementReaction)
  }
  const renderIcon = () => {
    if (weakness === 'plunge') return <FontAwesomeIcon icon={faExplosion} aria-hidden className={sizeClasses[size]} />
    if (weakness === 'projectiles') return <RocketIcon strokeWidth={2.2} aria-hidden className={sizeClasses[size]} />
    if (weakness === 'shield') return <ShieldCheckIcon strokeWidth={2.2} aria-hidden className={sizeClasses[size]} />
    if (weakness === 'heal') return <HeartPlusIcon strokeWidth={2.2} aria-hidden className={sizeClasses[size]} />
    return null
  }

  if (isElement(weakness)) return <ElementLabel {...innerProps} element={weakness} />
  if (isWeaponType(weakness)) return <WeaponLabel {...innerProps} weapon={weakness} />
  if (isReaction(weakness)) return <ReactionLabel {...innerProps} reaction={weakness} />
  return <IconLabel {...innerProps} label={t(`genshin.label.${weakness}`)} icon={renderIcon()} />
}
