import { useTranslation } from 'react-i18next'
import { type ElementLabelProps } from '../../components/element-label/element-label'
import { type GenshinDomainTrialEnemy, type GenshinElementType } from '../../data'

export const useEnemyElements = (enemy: GenshinDomainTrialEnemy) => {
  const { t } = useTranslation()
  const resistTypes = enemy.resistTypes ?? []
  const shieldTypes = enemy.shieldTypes ?? []
  const damageTypes = enemy.damageTypes
  const resShieldTypes = [...new Set([...resistTypes, ...shieldTypes])]

  const joinTooltips = (parts: (string | false)[]) => parts.filter(Boolean).join(' + ')

  const getElementTooltip = (type: GenshinElementType, shielded: boolean) => {
    const element = t(`genshin.element.${type}`)
    return shielded
      ? joinTooltips([
          resistTypes.includes(type) && t('genshin.format.elementRes', { element }),
          shieldTypes.includes(type) && t('genshin.format.elementShield', { element }),
        ])
      : t('genshin.format.elementDamage', { element })
  }

  const enemyLabelProps = [
    ...damageTypes.map((type): ElementLabelProps & { key: string } => ({
      key: `damage-${type}`,
      element: type,
      labelPos: 'none',
      shielded: false,
      tooltip: getElementTooltip(type, false),
    })),
    ...resShieldTypes.map((type): ElementLabelProps & { key: string } => ({
      key: `res-shield-${type}`,
      element: type,
      labelPos: 'none',
      shielded: true,
      tooltip: getElementTooltip(type, true),
    })),
  ]

  return { enemyLabelProps }
}
