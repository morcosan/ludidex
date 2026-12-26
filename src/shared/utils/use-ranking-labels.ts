import { useTranslation } from 'react-i18next'
import { type RatingValue, type TierListValue } from '../data'
import { type RatingLabels, type TierListLabels, type UserData } from '../state/types'

export const useRankingLabels = (props?: UserData['preferences']) => {
  const { t } = useTranslation()

  const defaultRatingLabels: RatingLabels = {
    10: t('genshin.ranking.favorite'),
    9: t('genshin.ranking.amazing'),
    8: t('genshin.ranking.lovely'),
    7: t('genshin.ranking.great'),
    6: t('genshin.ranking.good'),
    5: t('genshin.ranking.decent'),
    4: t('genshin.ranking.soso'),
    3: t('genshin.ranking.flawed'),
    2: t('genshin.ranking.lame'),
    1: t('genshin.ranking.awful'),
  }
  const defaultTierListLabels: TierListLabels = {
    SS: t('genshin.ranking.amazing'),
    S: t('genshin.ranking.lovely'),
    A: t('genshin.ranking.great'),
    B: t('genshin.ranking.good'),
    C: t('genshin.ranking.decent'),
    D: t('genshin.ranking.soso'),
    E: t('genshin.ranking.flawed'),
    F: t('genshin.ranking.lame'),
  }

  const ratingLabels = { ...defaultRatingLabels, ...props?.ratingLabels }
  const tierListLabels = { ...defaultTierListLabels, ...props?.tierListLabels }

  const formatRating = (rating?: RatingValue | null) => {
    return rating ? t('genshin.format.rating', { value: rating, label: ratingLabels[rating] }) : '--'
  }

  const formatTierList = (value?: TierListValue | null) => {
    return value ? `${value} - ${tierListLabels[value]}` : '--'
  }

  return { ratingLabels, tierListLabels, formatRating, formatTierList }
}
