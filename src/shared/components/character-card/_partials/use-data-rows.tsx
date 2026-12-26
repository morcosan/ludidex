import { useTranslation } from 'react-i18next'
import type { CharacterCardProps, DataRow, DataSection, GenshinStats, GenshinTierLists } from '../_types'

export const useDataRows = (props: CharacterCardProps) => {
  const { character } = props
  const { t } = useTranslation()

  const formatValue = (value?: unknown): string => {
    if (value === undefined) return '--'
    return typeof value === 'number' ? value.toLocaleString('en-US', { maximumFractionDigits: 1 }) : String(value)
  }

  const buildStatRows = <T extends object>(data: T, fields: DataRow<Extract<keyof T, string>>[]): DataRow[] => {
    return fields.map(({ name, label, percent, format }): DataRow => {
      const value = format && data[name] !== undefined ? format(formatValue(data[name])) : formatValue(data[name])
      return { name, label, percent, value, format }
    })
  }

  const tierListRows: DataRow<keyof GenshinTierLists>[] = [
    { name: 'mainDps', label: t('genshin.label.mainDps') },
    { name: 'subDps', label: t('genshin.label.subDps') },
    { name: 'support', label: t('genshin.label.support') },
    { name: 'exploration', label: t('genshin.label.exploration') },
    { name: 'story', label: t('general.label.story') },
    { name: 'aesthetic', label: t('general.label.aesthetic') },
    { name: 'personality', label: t('general.label.personality') },
  ]

  const formatConst = (value: string) => t('genshin.format.constellation', { value })
  const formatLevel = (value: string) => t('genshin.format.level', { value })

  const growthRows: DataRow<keyof GenshinStats>[] = [
    { name: 'level', label: t('general.label.level'), format: formatLevel },
    { name: 'constLv', label: t('genshin.label.constellations'), format: formatConst },
    { name: 'attackLv', label: t('genshin.stats.normalAttack'), format: formatLevel },
    { name: 'skillLv', label: t('genshin.stats.elemSkill'), format: formatLevel },
    { name: 'burstLv', label: t('genshin.stats.elemBurst'), format: formatLevel },
  ]
  const statRows: DataRow<keyof GenshinStats>[] = [
    { name: 'hp', label: t('genshin.stats.hp') },
    { name: 'atk', label: t('genshin.stats.atk') },
    { name: 'def', label: t('genshin.stats.def') },
    { name: 'em', label: t('genshin.stats.em') },
    { name: 'er', label: t('genshin.stats.er'), percent: true },
    { name: 'critRate', label: t('genshin.stats.critRate'), percent: true },
    { name: 'critDmg', label: t('genshin.stats.critDmg'), percent: true },
    {
      name: 'elemDmg',
      label: t('genshin.stats.elemDmg', { element: t(`genshin.element.${character.element}`) }),
      percent: true,
    },
  ]
  const dataSections: DataSection[] = [
    {
      label: t('general.label.growth'),
      rows: buildStatRows(character.stats || {}, growthRows),
      path: 'stats',
    },
    {
      label: t('general.label.stats'),
      rows: buildStatRows(character.stats || {}, statRows),
      path: 'stats',
      mono: true,
    },
    {
      label: t('genshin.label.baseStats'),
      rows: [
        { name: 'specialBonus', label: t('genshin.stats.specialBonus'), value: character.bonusStat },
        {
          name: 'normalAttackDmg',
          label: t('genshin.stats.normalAttackDmg'),
          value: character.na1HitDmg.map((value) => `${value}%`).join(' - '),
        },
      ],
    },
  ]

  return {
    dataSections,
    tierListRows,
    allStatRows: [...growthRows, ...statRows],
  }
}
