import { ItemList, TeamItem, type ItemListTokenKeys } from '@app-shared/components'
import { GENSHIN_DOMAINS, RATING_VALUES, TIER_LIST_VALUES, type TrialStatus } from '@app-shared/data'
import { type ItemSize, type TeamData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useUserLocalPrefsStore } from '@app-shared/state/use-user-local-prefs'
import { formatTime } from '@app-shared/utils/various'
import { ScrollArea } from '@design-system'
import { type RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderCellProps } from '../../_shared/types'
import { useViewNavContext } from '../../_shared/view-nav-provider'
import { unpackBossViewId, unpackDomainViewId, type ViewId } from '../../_shared/view-nav-utils'
import {
  BOSS_VIEW_STEP,
  DOMAIN_VIEW_STEP,
  TIER_KEYS_BY_PAGE_VIEW,
  TRIALS_VIEW_STEP,
  type PageViewId,
  type TierPageViewId,
} from '../_config'

interface TeamListingProps {
  teams: TeamData[]
  teamsPool: TeamData[]
  sortItems: (items: TeamData[]) => TeamData[]
  selectedTeamId?: string
  search?: string
  centered?: boolean
  onClickItem?: (team: TeamData) => void
  scrollRef?: RefObject<HTMLDivElement | null>
}

export const TeamListing = (props: TeamListingProps) => {
  const { teams, teamsPool, sortItems, selectedTeamId, scrollRef, search, centered, onClickItem } = props
  const { viewId, tabParam } = useViewNavContext<PageViewId>()
  const { t } = useTranslation()
  const setGenshinTeam = useUserDataStore((state) => state.setGenshinTeam)
  const userSettings = useUserLocalPrefsStore((state) => state.userSettings)

  const tokenKeysBySize: Record<ItemSize, ItemListTokenKeys> = {
    sm: { itemWidth: 'lg-1', minGap: 'xs-2', maxGap: 'xs-4' },
    md: { itemWidth: 'lg-2', minGap: 'xs-3', maxGap: 'xs-5' },
    lg: { itemWidth: 'lg-4', minGap: 'xs-3', maxGap: 'xs-6' },
  }
  const classNamesBySize: Record<ItemSize, ListingClassNames> = {
    sm: { list: 'p-xs-4', row: 'min-h-sm-9' },
    md: { list: 'p-xs-5', row: 'min-h-md-0' },
    lg: { list: 'p-xs-6', row: 'min-h-md-2' },
  }
  const tokenKeys = tokenKeysBySize[userSettings.teamItemSize]
  const classNames = classNamesBySize[userSettings.teamItemSize]

  const selectedBossId = unpackBossViewId(viewId)
  const selectedDomainId = unpackDomainViewId(viewId)
  const selectedDomain = selectedDomainId ? GENSHIN_DOMAINS.find(({ id }) => id === selectedDomainId) : undefined
  const selectedTrialId = selectedDomain?.trials.find(({ id }) => id === tabParam)?.id ?? selectedDomain?.trials[0]?.id

  const isRankingView = viewId === 'rating' || viewId.startsWith('tier-')
  const isBossView = selectedBossId !== undefined
  const isDomainView = selectedDomainId !== undefined
  const isSortingView = viewId.startsWith('sort-') || isDomainView || isBossView

  const getRankingValue = (team: TeamData, viewId: ViewId) => {
    if (viewId === 'rating') return team.rating
    const tierListKey = TIER_KEYS_BY_PAGE_VIEW[viewId as TierPageViewId]
    return tierListKey ? team.tierLists?.[tierListKey] : undefined
  }

  const getTrialCount = (team: TeamData, source: 'bossFights' | 'domainTrials', status: TrialStatus) => {
    return Object.values(team[source] ?? {}).filter((time) => {
      const trialStatus: TrialStatus = time === undefined ? 'pending' : time === 0 ? 'defeat' : 'victory'
      return trialStatus === status
    }).length
  }

  const getSortingValue = (team: TeamData) => {
    if (viewId === 'sort-domain-trial-victory') return getTrialCount(team, 'domainTrials', 'victory') || undefined
    if (viewId === 'sort-domain-trial-defeat') return getTrialCount(team, 'domainTrials', 'defeat') || undefined
    if (viewId === 'sort-boss-fight-victory') return getTrialCount(team, 'bossFights', 'victory') || undefined
    if (viewId === 'sort-boss-fight-defeat') return getTrialCount(team, 'bossFights', 'defeat') || undefined
    if (isBossView && selectedBossId) return team.bossFights?.[selectedBossId]
    return selectedTrialId ? team.domainTrials?.[selectedTrialId] : undefined
  }

  const computeSortLabel = (team: TeamData) => {
    let count = 0
    if (viewId === 'sort-domain-trial-victory') count = getTrialCount(team, 'domainTrials', 'victory')
    if (viewId === 'sort-domain-trial-defeat') count = getTrialCount(team, 'domainTrials', 'defeat')
    if (count > 0) return t('genshin.format.trialCount', { count })
    if (viewId === 'sort-boss-fight-victory') count = getTrialCount(team, 'bossFights', 'victory')
    if (viewId === 'sort-boss-fight-defeat') count = getTrialCount(team, 'bossFights', 'defeat')
    if (count > 0) return t('genshin.format.bossFightCount', { count })

    if (isBossView && selectedBossId) {
      const fightTime = team.bossFights?.[selectedBossId]
      if (fightTime !== undefined) return fightTime === 0 ? t('general.label.defeat') : formatTime(fightTime)
    }
    if (isDomainView && selectedTrialId) {
      const trialTime = team.domainTrials?.[selectedTrialId]
      if (trialTime !== undefined) return trialTime === 0 ? t('general.label.defeat') : formatTime(trialTime)
    }
    return undefined
  }

  const handleDropItem = (team: TeamData, newValue: RankValue) => {
    if (!teamsPool.some((poolTeam) => poolTeam.id === team.id)) return

    if (viewId === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinTeam(team.id, { ...team, rating })
      return
    }

    const tierListKey = TIER_KEYS_BY_PAGE_VIEW[viewId as TierPageViewId]
    if (tierListKey) {
      const tierListValue = TIER_LIST_VALUES.find((tier) => tier === newValue)
      const tierLists = { ...team.tierLists, [tierListKey]: tierListValue }
      setGenshinTeam(team.id, { ...team, tierLists })
    }
  }

  const isSavedTeam = (team: TeamData) => teamsPool.some((poolTeam) => poolTeam.id === team.id)

  const renderCell = (param: RenderCellProps<TeamData>) => (
    <li key={param.item.id} className={cx('relative', param.cellClass)} style={param.cellStyle}>
      {param.cellChildren}
      <TeamItem
        ref={param.ref}
        team={param.item}
        selected={param.item.id === selectedTeamId}
        size={userSettings.teamItemSize}
        sortLabel={computeSortLabel(param.item)}
        search={search}
        className={param.itemClass}
        onClick={onClickItem}
      >
        {param.itemChildren}
      </TeamItem>
    </li>
  )

  return (
    <ScrollArea ref={scrollRef} className="flex h-full">
      {teams.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noTeams')}</p>
      ) : isRankingView ? (
        <RankingView
          items={teams}
          viewId={viewId}
          getItemId={(team) => team.id}
          getItemValue={getRankingValue}
          renderCell={renderCell}
          sortItems={sortItems}
          canDragItem={isSavedTeam}
          tokenKeys={tokenKeys}
          classNames={classNames}
          onDropItem={handleDropItem}
        />
      ) : isSortingView ? (
        <SortingView
          type={isDomainView || isBossView ? 'timer' : 'default'}
          items={teams}
          itemsPool={teamsPool}
          valueStep={isDomainView ? DOMAIN_VIEW_STEP : isBossView ? BOSS_VIEW_STEP : TRIALS_VIEW_STEP}
          getItemValue={getSortingValue}
          renderCell={renderCell}
          sortOrder={isDomainView || isBossView ? 'asc' : 'desc'}
          tokenKeys={tokenKeys}
          classNames={classNames}
        />
      ) : (
        <ItemList
          tokenKeys={tokenKeys}
          renderCells={(cellStyle) => teams.map((team) => renderCell({ item: team, cellStyle }))}
          centered={centered}
        />
      )}
    </ScrollArea>
  )
}
