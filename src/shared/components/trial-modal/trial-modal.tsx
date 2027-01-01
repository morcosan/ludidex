import { Modal, ScrollArea, useViewportService } from '@design-system'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { GENSHIN_CHARACTERS_BY_ID, type TrialType } from '../../data'
import { type BossFightData, type DomainTrialData } from '../../state/types'
import { useUserDataStore } from '../../state/use-user-data'
import { unpackTeamId } from '../../state/utils'
import { useBossFightListing, type BossFightHistory } from '../../utils/use-boss-fight-listing'
import { useDomainTrialListing, type DomainTrialHistory } from '../../utils/use-domain-trial-listing'
import { countFilters, formatTime, parseTime } from '../../utils/various'
import { ModalTitle } from '../_shared/modal-title'
import { TrialsSummary } from '../_shared/trials-summary'
import { FiltersSection, type Filters } from '../filters-section/filters-section'
import { ListHeader } from '../list-header/list-header'
import { BossFightItem } from './_partials/boss-fight-item'
import { DomainTrialItem } from './_partials/domain-trial-item'

export interface TrialModalProps {
  type: TrialType
  opened: boolean
  title: string
  teamId: string
  onClose?: () => void
}

export const TrialModal = (props: TrialModalProps) => {
  const { type, opened, title, teamId, onClose } = props
  const { t } = useTranslation()
  const { isViewportMaxMD } = useViewportService()
  const userDomainTrials = useUserDataStore((state) => state.userData?.genshin?.teams?.[teamId]?.domainTrials)
  const userBossFights = useUserDataStore((state) => state.userData?.genshin?.teams?.[teamId]?.bossFights)
  const setGenshinTeam = useUserDataStore((state) => state.setGenshinTeam)
  const [filters, setFilters] = useState<Filters>(() => ({
    elements: [],
    nations: [],
    trialStatuses: [],
    ...(type === 'domain' ? { domainTypes: [] } : { bossTypes: [] }),
    search: '',
  }))
  const [editing, setEditing] = useState(false)
  const { control, formState, handleSubmit, reset } = useForm<Record<string, string>>({
    defaultValues: {},
    mode: 'onTouched',
  })
  const [ghostTrialItems, setGhostTrialItems] = useState<Record<string, DomainTrialHistory>>({})
  const [ghostFightItems, setGhostFightItems] = useState<Record<string, BossFightHistory>>({})
  const { allDomainTrials, listedDomainTrials } = useDomainTrialListing({
    filters,
    teamId,
    ghostItems: ghostTrialItems,
  })
  const { allBossFights, listedBossFights } = useBossFightListing({ filters, teamId, ghostItems: ghostFightItems })
  const itemCount = type === 'domain' ? listedDomainTrials.length : listedBossFights.length
  const filterCount = countFilters(filters)
  const teamMembers = unpackTeamId(teamId).flatMap((id) => GENSHIN_CHARACTERS_BY_ID[id] ?? [])
  const itemClass = cx('min-w-lg-8 flex-1')

  const getDefaultValues = () => {
    const items = type === 'domain' ? allDomainTrials : allBossFights
    return Object.fromEntries(items.map(({ id, time }) => [id, formatTime(time) ?? '']))
  }

  const handleEdit = () => {
    reset(getDefaultValues())
    setEditing(true)
  }

  const handleDiscard = () => {
    reset(getDefaultValues())
    setEditing(false)
  }

  const handleSave = handleSubmit((values) => {
    const currentTeam = useUserDataStore.getState().userData?.genshin?.teams?.[teamId]
    if (!currentTeam) return

    const parsedTimes = Object.fromEntries(
      Object.entries(values).flatMap(([trialId, value]) => {
        if (!value.trim()) return []
        const time = parseTime(value)
        return time === undefined ? [] : [[trialId, time]]
      }),
    )

    if (type === 'domain') {
      const editedTrials = allDomainTrials
        .filter((trial) => trial.time !== parsedTimes[trial.id])
        .map((prev): DomainTrialHistory => ({ prev, next: { ...prev, time: parsedTimes[prev.id], ghostly: true } }))
      setGenshinTeam(teamId, { ...currentTeam, domainTrials: parsedTimes })
      setGhostTrialItems(Object.fromEntries(editedTrials.map(({ prev, next }) => [prev.id, { prev, next }])))
    }

    if (type === 'boss') {
      const editedFights = allBossFights
        .filter((boss) => boss.time !== parsedTimes[boss.id])
        .map((prev): BossFightHistory => ({ prev, next: { ...prev, time: parsedTimes[prev.id], ghostly: true } }))
      setGenshinTeam(teamId, { ...currentTeam, bossFights: parsedTimes })
      setGhostFightItems(Object.fromEntries(editedFights.map(({ prev, next }) => [prev.id, { prev, next }])))
    }

    reset(values)
    setEditing(false)
  })

  const handleChangeFilters = (nextFilters: Filters) => {
    setFilters({
      elements: nextFilters.elements ?? [],
      nations: nextFilters.nations ?? [],
      ...(type === 'domain'
        ? { domainTypes: nextFilters.domainTypes ?? [] }
        : { bossTypes: nextFilters.bossTypes ?? [] }),
      trialStatuses: nextFilters.trialStatuses ?? [],
      search: nextFilters.search ?? '',
    })
    setGhostTrialItems({})
    setGhostFightItems({})
  }

  useEffect(() => {
    if (!opened) return
    setEditing(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened])

  const renderItems = () => {
    const Component = type === 'domain' ? DomainTrialItem : BossFightItem
    const items = type === 'domain' ? listedDomainTrials : listedBossFights

    return items.map((item) => (
      <li key={item.id} className={itemClass}>
        <Component
          trial={item as DomainTrialData}
          boss={item as BossFightData}
          control={control}
          editing={item.ghostly ? false : editing}
          search={filters.search}
          onTimeout={() => (type === 'domain' ? setGhostTrialItems({}) : setGhostFightItems({}))}
        />
      </li>
    ))
  }

  const renderFilters = (extraClass?: string) => (
    <FiltersSection
      type="trial"
      trialType={type}
      filters={filters}
      surface="paper"
      className={extraClass}
      onChange={handleChangeFilters}
    />
  )

  return (
    <Modal
      opened={opened}
      title={
        <ModalTitle
          title={title}
          subtitle={t(type === 'domain' ? 'genshin.label.domainTrials' : 'genshin.label.bossFights')}
          members={teamMembers}
          className="w-character-card"
        />
      }
      width="xxl"
      height="full"
      editable
      editing={editing}
      sheetLabel={isViewportMaxMD && t('general.label.filters')}
      sheetBody={isViewportMaxMD && renderFilters('mt-xs-3')}
      noFooter
      noDismiss={formState.isDirty}
      classNames={{
        body: cx('gap-xs-7 flex h-full overflow-auto!', isViewportMaxMD ? 'flex-col px-0!' : 'overflow-visible! pr-0!'),
      }}
      data-trials-modal
      onEdit={handleEdit}
      onSave={handleSave}
      onDiscard={handleDiscard}
      onClose={onClose}
    >
      {/* LEFT SIDE */}
      <div
        className={cx(
          'gap-sm-0 flex min-h-0 flex-col',
          isViewportMaxMD ? 'mx-xs-9' : 'min-w-character-card w-character-card',
        )}
      >
        <TrialsSummary
          type={type}
          trials={type === 'domain' ? userDomainTrials : userBossFights}
          variant="header"
          className={cx('mt-xs-5 mb-xs-9', !isViewportMaxMD && 'mr-a11y-padding')}
        />
        {!isViewportMaxMD && <ScrollArea className="gap-sm-2 flex flex-1 flex-col">{renderFilters()}</ScrollArea>}
      </div>

      {/* RIGHT SIDE */}
      <div className={cx('relative flex-1', isViewportMaxMD && 'mt-sm-0 ml-xs-9 min-h-0')}>
        <ListHeader
          title={t(type === 'domain' ? 'genshin.label.domainTrials' : 'genshin.label.bossFights')}
          itemCount={itemCount}
          filterCount={filterCount}
          search={filters.search}
          surface="paper"
          className="-top-xs-4 absolute left-0 z-10 -translate-y-full"
        />

        <ScrollArea className={cx('h-full overflow-y-scroll!', isViewportMaxMD ? 'pr-xs-6!' : 'pr-xs-5!')}>
          {itemCount === 0 ? (
            <p className="text-size-sm text-color-text-subtle">
              {t(type === 'domain' ? 'genshin.notice.noDomainTrials' : 'genshin.notice.noBossFights')}
            </p>
          ) : (
            <ul className="gap-xs-5 py-xs-0 flex flex-wrap">
              {renderItems()}
              {/* SPACE FILLER */}
              <li className={itemClass} />
              <li className={itemClass} />
              <li className={itemClass} />
            </ul>
          )}
        </ScrollArea>
      </div>
    </Modal>
  )
}
