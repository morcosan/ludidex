import { useTranslation } from 'react-i18next'
import { type RatingValue } from '../data'
import { type CharacterData, type CharacterLabelKey } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { useRankingLabels } from './use-ranking-labels'
import { formatInteger, formatPercent } from './various'

export const useCharacterLabel = () => {
  const userPrefs = useUserDataStore((state) => state.userData?.preferences)
  const { t } = useTranslation()
  const { ratingLabels } = useRankingLabels(userPrefs)

  const computeLabel = (character: CharacterData, labelKey: CharacterLabelKey | null): string => {
    if (!labelKey) return ''

    if (labelKey === 'status') return character.status ? t(`genshin.status.${character.status}`) : ''
    if (labelKey === 'rating') {
      return character.rating
        ? t('genshin.format.rating', {
            value: character.rating,
            label: ratingLabels[character.rating as RatingValue],
          })
        : ''
    }
    if (labelKey === 'const') {
      const constLv = character.stats?.constLv
      return constLv === undefined ? '' : t('genshin.format.constellation', { value: formatInteger(constLv) })
    }

    const value = character.stats?.[labelKey]
    if (value === undefined) return ''

    const isPercent = labelKey === 'er' || labelKey === 'critRate' || labelKey === 'critDmg'
    const formatted = isPercent ? formatPercent(value, true) : formatInteger(value, true)
    return t(`genshin.format.${labelKey}`, { value: formatted })
  }

  return { computeLabel }
}
