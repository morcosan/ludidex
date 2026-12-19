import { useCallback, useMemo } from 'react'
import { type Filters } from '../components'
import { type TrialState } from '../data'
import { type BossFightData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { useBossListing } from './use-boss-listing'
import { isTimerFailed } from './various'

export type BossFightHistory = {
  prev: BossFightData
  next: BossFightData
}

export interface UseBossFightListingProps {
  teamId: string
  filters: Filters
  ghostItems: Record<string, BossFightHistory>
}

export const useBossFightListing = (props: UseBossFightListingProps) => {
  const { teamId, filters, ghostItems } = props
  const userBossFights = useUserDataStore((state) => state.userData?.genshin?.teams?.[teamId]?.bossFights)
  const { allBosses, listedBosses } = useBossListing(filters)

  const allBossFights = useMemo(
    () =>
      allBosses.map((boss): BossFightData => ({
        ...boss,
        time: userBossFights?.[boss.id],
      })),
    [allBosses, userBossFights],
  )

  const matchesFilters = useCallback(
    (bossFight: BossFightData) => {
      const trialState: TrialState =
        bossFight.time === undefined ? 'pending' : isTimerFailed(bossFight.time) ? 'failed' : 'completed'
      return (
        listedBosses.some((boss) => boss.id === bossFight.id) &&
        (!filters.trialStates?.length || filters.trialStates.includes(trialState))
      )
    },
    [filters.trialStates, listedBosses],
  )

  const listedBossFights = useMemo(() => {
    return allBossFights.flatMap((bossFight) => {
      return matchesFilters(bossFight)
        ? [bossFight]
        : ghostItems[bossFight.id] && matchesFilters(ghostItems[bossFight.id].prev)
          ? [ghostItems[bossFight.id].next]
          : []
    })
  }, [allBossFights, ghostItems, matchesFilters])

  return { allBossFights: allBossFights, listedBossFights }
}
