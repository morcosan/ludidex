import { useTranslation } from 'react-i18next'
import { type RatingValue } from '../data'
import { type CharacterData, type CharacterLabel } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { useRankingLabels } from './use-ranking-labels'
import { formatInteger, formatPercent } from './various'

export const useCharacterLabel = () => {
  const userPrefs = useUserDataStore((state) => state.userData?.preferences)
  const { t } = useTranslation()
  const { ratingLabels } = useRankingLabels(userPrefs)

  const getCharLabel = (character: CharacterData, label: CharacterLabel | null): string | undefined => {
    if (!label) return undefined

    if (label === 'status') return character.status ? t(`game.label.${character.status}`) : undefined
    if (label === 'rating')
      return character.rating
        ? t('game.format.rating', {
            value: character.rating,
            label: ratingLabels[character.rating as RatingValue],
          })
        : undefined

    const value = character.stats?.[label]
    if (value === undefined) return undefined

    const isPercent = label === 'er' || label === 'critRate' || label === 'critDmg'
    const formatted = isPercent ? formatPercent(value, true) : formatInteger(value, true)
    return t(`game.format.${label}`, { value: formatted })
  }

  return { getCharLabel }
}
