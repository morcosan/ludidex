import { TeamItem, type TeamItemProps } from '@app-shared/components'
import { GENSHIN_DOMAIN_IDS, RATING_VALUES, TIER_LIST_VALUES } from '@app-shared/data'
import { type GenshinTeam, type ItemSize } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useUserSettingsStore } from '@app-shared/state/use-user-settings'
import { type ViewType } from '@app-shared/utils/use-view-options'
import { formatTime, isTimerFailed } from '@app-shared/utils/various'
import { ScrollArea } from '@design-system'
import { useState, type RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { DragDropPlaceholder } from '../../_shared/drag-drop-placeholder'
import { DraggableItem } from '../../_shared/draggable-item'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue } from '../../_shared/types'
import {
  DOMAIN_VIEW_STEP,
  TEAM_TIER_KEYS_BY_VIEW,
  TRIALS_VIEW_STEP,
  type TeamTierViewType,
  type TeamViewType,
} from '../_config'

interface TeamListingProps extends ReactProps {
  teams: GenshinTeam[]
  teamsPool: GenshinTeam[]
  viewType: TeamViewType
  sortItems: (items: GenshinTeam[]) => GenshinTeam[]
  selectedTrialId?: string
  selectedTeamId?: string
  search?: string
  onClickItem?: (team: GenshinTeam) => void
  scrollRef?: RefObject<HTMLDivElement | null>
}

export const TeamListing = (props: TeamListingProps) => {
  const { teams, teamsPool, viewType, sortItems, selectedTrialId, selectedTeamId, scrollRef, search, className } = props
  const { onClickItem } = props
  const { t } = useTranslation()
  const setGenshinTeam = useUserDataStore((state) => state.setGenshinTeam)
  const userSettings = useUserSettingsStore((state) => state.userSettings)
  const [draggedItem, setDraggedItem] = useState<GenshinTeam | null>(null)

  const classNamesBySize: Record<ItemSize, ListingClassNames> = {
    sm: { list: 'gap-xs-4 p-xs-4', row: 'min-h-sm-9' },
    md: { list: 'gap-xs-5 p-xs-5', row: 'min-h-md-0' },
    lg: { list: 'gap-xs-6 p-xs-6', row: 'min-h-md-2' },
  }
  const classNames = classNamesBySize[userSettings.teamItemSize]

  const isRankingView = viewType === 'rating' || viewType.startsWith('tier-')
  const isDomainView = GENSHIN_DOMAIN_IDS.includes(viewType)
  const isSortingView = viewType.startsWith('sort-') || isDomainView

  const getRankingValue = (team: GenshinTeam, viewType: ViewType) => {
    if (viewType === 'rating') return team.rating
    const tierListKey = TEAM_TIER_KEYS_BY_VIEW[viewType as TeamTierViewType]
    return tierListKey ? team.tierLists?.[tierListKey] : undefined
  }

  const getSortingValue = (team: GenshinTeam) => {
    if (viewType === 'sort-trials-done') return getDoneTrialCount(team) || undefined
    if (viewType === 'sort-trials-failed') return getFailedTrialCount(team) || undefined
    return selectedTrialId ? team.trials?.[selectedTrialId] : undefined
  }

  const getFailedTrialCount = (team: GenshinTeam) => Object.values(team.trials ?? {}).filter(isTimerFailed).length
  const getDoneTrialCount = (team: GenshinTeam) => {
    return Object.values(team.trials ?? {}).filter((time) => !isTimerFailed(time)).length
  }

  const getLabelTop = (team: GenshinTeam) => {
    let count = 0
    if (viewType === 'sort-trials-done') count = getDoneTrialCount(team)
    if (viewType === 'sort-trials-failed') count = getFailedTrialCount(team)
    if (count > 0) return t('game.format.trialCount', { count })

    if (isDomainView && selectedTrialId) {
      const trialTime = team.trials?.[selectedTrialId]
      if (trialTime !== undefined) return isTimerFailed(trialTime) ? t('game.label.failed') : formatTime(trialTime)
    }
    return undefined
  }

  const handleDropItem = (team: GenshinTeam, newValue: RankValue) => {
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

  const isSavedTeam = (team: GenshinTeam) => teamsPool.some((poolTeam) => poolTeam.id === team.id)

  const renderItem = (team: GenshinTeam, isTarget?: boolean, isGhost?: boolean) => {
    const render = (ref?: TeamItemProps['ref'], hasPlaceholder?: boolean) => (
      <>
        <TeamItem
          team={team}
          search={search}
          selected={team.id === selectedTeamId}
          size={userSettings.teamItemSize}
          labelTop={getLabelTop(team)}
          className={!ref ? cx('invisible') : undefined}
          onClick={onClickItem}
          ref={ref}
        />
        {isTarget && hasPlaceholder && <DragDropPlaceholder />}
      </>
    )
    return (
      <li key={team.id} className="relative">
        {isRankingView ? (
          isGhost ? (
            render(undefined, true)
          ) : isSavedTeam(team) ? (
            <DraggableItem id={team.id} value={team} onDrag={setDraggedItem} render={render} />
          ) : (
            render()
          )
        ) : (
          render()
        )}
      </li>
    )
  }

  return (
    <ScrollArea ref={scrollRef} className={cx('flex flex-1', className)}>
      {teams.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('general.notice.noTeams')}</p>
      ) : isRankingView ? (
        <RankingView
          items={teams}
          viewType={viewType}
          getItemId={(team) => team.id}
          getItemValue={getRankingValue}
          renderItem={renderItem}
          sortItems={sortItems}
          draggedItem={draggedItem}
          classNames={classNames}
          onDropItem={handleDropItem}
          onDragEnd={() => setDraggedItem(null)}
        />
      ) : isSortingView ? (
        <SortingView
          type={isDomainView ? 'timer' : 'default'}
          items={teams}
          itemsPool={teamsPool}
          valueStep={isDomainView ? DOMAIN_VIEW_STEP : TRIALS_VIEW_STEP}
          getItemValue={getSortingValue}
          renderItem={renderItem}
          sortOrder={isDomainView ? 'asc' : 'desc'}
          classNames={classNames}
        />
      ) : (
        <ul className={cx('flex h-fit flex-1 flex-wrap p-0!', classNames.list)}>
          {teams.map((item) => renderItem(item))}
        </ul>
      )}
    </ScrollArea>
  )
}
