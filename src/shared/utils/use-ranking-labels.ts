import { useTranslation } from 'react-i18next'
import { type RatingLabels, type TierListLabels, type UserData } from '../state/types'

export const useRankingLabels = (props?: UserData['preferences']) => {
  const { t } = useTranslation()

  const defaultRatingLabels: RatingLabels = {
    10: t('game.ranking.favorite'),
    9: t('game.ranking.amazing'),
    8: t('game.ranking.lovely'),
    7: t('game.ranking.great'),
    6: t('game.ranking.good'),
    5: t('game.ranking.decent'),
    4: t('game.ranking.soso'),
    3: t('game.ranking.flawed'),
    2: t('game.ranking.lame'),
    1: t('game.ranking.awful'),
  }
  const defaultTierListLabels: TierListLabels = {
    SS: t('game.ranking.amazing'),
    S: t('game.ranking.lovely'),
    A: t('game.ranking.great'),
    B: t('game.ranking.good'),
    C: t('game.ranking.decent'),
    D: t('game.ranking.soso'),
    E: t('game.ranking.flawed'),
    F: t('game.ranking.lame'),
  }

  const ratingLabels = { ...defaultRatingLabels, ...props?.ratingLabels }
  const tierListLabels = { ...defaultTierListLabels, ...props?.tierListLabels }

  return { ratingLabels, tierListLabels }
}
