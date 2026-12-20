import { TeamItem } from '@app-shared/components'
import { GENSHIN_DOMAIN_IDS, RATING_VALUES, TIER_LIST_VALUES } from '@app-shared/data'
import { type ItemSize, type TeamData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useUserLocalPrefsStore } from '@app-shared/state/use-user-local-prefs'
import { type ViewType } from '@app-shared/utils/use-view-options'
import { formatTime } from '@app-shared/utils/various'
import { ScrollArea } from '@design-system'
import { type RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderItemParam } from '../../_shared/types'
import {
  DOMAIN_VIEW_STEP,
  TEAM_TIER_KEYS_BY_VIEW,
  TRIALS_VIEW_STEP,
  type TeamTierViewType,
  type TeamViewType,
} from '../_config'

interface TeamListingProps extends ReactProps {
  teams: TeamData[]
  teamsPool: TeamData[]
  viewType: TeamViewType
  sortItems: (items: TeamData[]) => TeamData[]
  selectedTrialId?: string
  selectedTeamId?: string
  search?: string
  onClickItem?: (team: TeamData) => void
  scrollRef?: RefObject<HTMLDivElement | null>
}

export const TeamListing = (props: TeamListingProps) => {
  const { teams, teamsPool, viewType, sortItems, selectedTrialId, selectedTeamId, scrollRef, search, className } = props
  const { onClickItem } = props
  const { t } = useTranslation()
  const setGenshinTeam = useUserDataStore((state) => state.setGenshinTeam)
  const userSettings = useUserLocalPrefsStore((state) => state.userSettings)

  const classNamesBySize: Record<ItemSize, ListingClassNames> = {
    sm: { list: 'gap-xs-4 p-xs-4', row: 'min-h-sm-9' },
    md: { list: 'gap-xs-5 p-xs-5', row: 'min-h-md-0' },
    lg: { list: 'gap-xs-6 p-xs-6', row: 'min-h-md-2' },
  }
  const classNames = classNamesBySize[userSettings.teamItemSize]

  const isRankingView = viewType === 'rating' || viewType.startsWith('tier-')
  const isDomainView = GENSHIN_DOMAIN_IDS.includes(viewType)
  const isSortingView = viewType.startsWith('sort-') || isDomainView

  const getRankingValue = (team: TeamData, viewType: ViewType) => {
    if (viewType === 'rating') return team.rating
    const tierListKey = TEAM_TIER_KEYS_BY_VIEW[viewType as TeamTierViewType]
    return tierListKey ? team.tierLists?.[tierListKey] : undefined
  }

  const getSortingValue = (team: TeamData) => {
    if (viewType === 'sort-domain-trial-victory') return getTrialVictoryCount(team) || undefined
    if (viewType === 'sort-domain-trial-defeat') return getTrialDefeatCount(team) || undefined
    if (viewType === 'sort-boss-fight-victory') return getBossFightVictoryCount(team) || undefined
    if (viewType === 'sort-boss-fight-defeat') return getBossFightDefeatCount(team) || undefined
    return selectedTrialId ? team.domainTrials?.[selectedTrialId] : undefined
  }

  const getTrialDefeatCount = (team: TeamData) => Object.values(team.domainTrials ?? {}).filter((time) => time === 0).length
  const getTrialVictoryCount = (team: TeamData) => {
    return Object.values(team.domainTrials ?? {}).filter((time) => time !== undefined && time > 0).length
  }
  const getBossFightDefeatCount = (team: TeamData) => Object.values(team.bossFights ?? {}).filter((time) => time === 0).length
  const getBossFightVictoryCount = (team: TeamData) => {
    return Object.values(team.bossFights ?? {}).filter((time) => time !== undefined && time > 0).length
  }

  const computeSortLabel = (team: TeamData) => {
    let count = 0
    if (viewType === 'sort-domain-trial-victory') count = getTrialVictoryCount(team)
    if (viewType === 'sort-domain-trial-defeat') count = getTrialDefeatCount(team)
    if (count > 0) return t('genshin.format.trialCount', { count })
    if (viewType === 'sort-boss-fight-victory') count = getBossFightVictoryCount(team)
    if (viewType === 'sort-boss-fight-defeat') count = getBossFightDefeatCount(team)
    if (count > 0) return t('genshin.format.bossFightCount', { count })

    if (isDomainView && selectedTrialId) {
      const trialTime = team.domainTrials?.[selectedTrialId]
      if (trialTime !== undefined) return trialTime === 0 ? t('general.label.defeat') : formatTime(trialTime)
    }
    return undefined
  }

  const handleDropItem = (team: TeamData, newValue: RankValue) => {
    if (!teamsPool.some((poolTeam) => poolTeam.id === team.id)) return

    if (viewType === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinTeam(team.id, { ...team, rating })
      return
    }

    const tierListKey = TEAM_TIER_KEYS_BY_VIEW[viewType as TeamTierViewType]
    if (tierListKey) {
      const tierListValue = TIER_LIST_VALUES.find((tier) => tier === newValue)
      const tierLists = { ...team.tierLists, [tierListKey]: tierListValue }
      setGenshinTeam(team.id, { ...team, tierLists })
    }
  }

  const isSavedTeam = (team: TeamData) => teamsPool.some((poolTeam) => poolTeam.id === team.id)

  const renderItem = ({ item, ref, className, children }: RenderItemParam<TeamData>) => (
    <TeamItem
      ref={ref}
      team={item}
      selected={item.id === selectedTeamId}
      size={userSettings.teamItemSize}
      sortLabel={computeSortLabel(item)}
      search={search}
      className={className}
      onClick={onClickItem}
    >
      {children}
    </TeamItem>
  )

  return (
    <ScrollArea ref={scrollRef} className={cx('flex flex-1', className)}>
      {teams.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noTeams')}</p>
      ) : isRankingView ? (
        <RankingView
          items={teams}
          viewType={viewType}
          getItemId={(team) => team.id}
          getItemValue={getRankingValue}
          renderItem={renderItem}
          sortItems={sortItems}
          canDragItem={isSavedTeam}
          classNames={classNames}
          onDropItem={handleDropItem}
        />
      ) : isSortingView ? (
        <SortingView
          type={isDomainView ? 'timer' : 'default'}
          items={teams}
          itemsPool={teamsPool}
          valueStep={isDomainView ? DOMAIN_VIEW_STEP : TRIALS_VIEW_STEP}
          getItemId={(team) => team.id}
          getItemValue={getSortingValue}
          renderItem={(team) => renderItem({ item: team })}
          sortOrder={isDomainView ? 'asc' : 'desc'}
          classNames={classNames}
        />
      ) : (
        <ul className={cx('flex h-fit flex-1 flex-wrap p-0!', classNames.list)}>
          {teams.map((team) => (
            <li key={team.id}>{renderItem({ item: team })}</li>
          ))}
        </ul>
      )}
    </ScrollArea>
  )
}
