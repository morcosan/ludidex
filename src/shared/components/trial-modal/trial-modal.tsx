import { Modal, ScrollArea } from '@design-system'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { GENSHIN_CHARACTERS_BY_ID } from '../../data'
import { useUserDataStore } from '../../state/use-user-data'
import { unpackTeamId } from '../../state/utils'
import { useTrialListing, type TrialHistory } from '../../utils/use-trial-listing'
import { countFilters, formatTime, parseTime } from '../../utils/various'
import { ModalTitle } from '../_shared/modal-title'
import { TrialsSummary } from '../_shared/trials-summary'
import { FiltersSection, type Filters } from '../filters-section/filters-section'
import { GhostlyItem } from '../ghostly-item/ghostly-item'
import { ListHeader } from '../list-header/list-header'
import { DomainTrialItem } from './_partials/domain-trial-item'

export interface TrialsModalProps {
  type: 'domain' | 'boss'
  opened: boolean
  title: string
  teamId: string
  onClose?: () => void
}

export const TrialModal = (props: TrialsModalProps) => {
  const { type, opened, title, teamId, onClose } = props
  const { t } = useTranslation()
  const userTrials = useUserDataStore((state) => state.userData?.genshin?.teams?.[teamId]?.domainTrials)
  const setGenshinTeam = useUserDataStore((state) => state.setGenshinTeam)
  const [filters, setFilters] = useState<Filters>({
    elements: [],
    nations: [],
    trialStates: [],
    domainTypes: [],
    search: '',
  })
  const [editing, setEditing] = useState(false)
  const { control, formState, handleSubmit, reset } = useForm<Record<string, string>>({
    defaultValues: {},
    mode: 'onTouched',
  })
  const [ghostTrials, setGhostTrials] = useState<Record<string, TrialHistory>>({})
  const { allTrials, listedTrials } = useTrialListing({ filters, teamId, ghostTrials })
  const filterCount = countFilters(filters)
  const teamMembers = unpackTeamId(teamId).flatMap((id) => GENSHIN_CHARACTERS_BY_ID[id] ?? [])

  const getDefaultValues = () => Object.fromEntries(allTrials.map(({ id, time }) => [id, formatTime(time) ?? '']))

  const handleChangeFilters = (nextFilters: Filters) => {
    setFilters({
      elements: nextFilters.elements ?? [],
      nations: nextFilters.nations ?? [],
      trialStates: nextFilters.trialStates ?? [],
      domainTypes: nextFilters.domainTypes ?? [],
      search: nextFilters.search ?? '',
    })
    setGhostTrials({})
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
    const editedTrials = allTrials
      .filter((trial) => trial.time !== parsedTimes[trial.id])
      .map((prev): TrialHistory => ({ prev, next: { ...prev, time: parsedTimes[prev.id], ghostly: true } }))

    setGenshinTeam(teamId, { ...currentTeam, domainTrials: parsedTimes })
    setGhostTrials(Object.fromEntries(editedTrials.map(({ prev, next }) => [prev.id, { prev, next }])))
    reset(values)
    setEditing(false)
  })

  useEffect(() => {
    if (!opened) return
    setEditing(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened])

  return (
    <Modal
      opened={opened}
      title={
        <ModalTitle
          title={title}
          subtitle={t('genshin.label.domainTrials')}
          members={teamMembers}
          className="w-character-card"
        />
      }
      width="xxl"
      height="full"
      editable
      editing={editing}
      noFooter
      noDismiss={formState.isDirty}
      classNames={{ body: 'gap-xs-7 flex h-full overflow-visible! pr-0!' }}
      data-trials-modal
      onEdit={handleEdit}
      onSave={handleSave}
      onDiscard={handleDiscard}
      onClose={onClose}
    >
      {/* LEFT SIDE */}
      <div className="w-character-card gap-sm-0 flex min-h-0 flex-col">
        <TrialsSummary trials={userTrials} variant="header" className="mt-xs-5 mb-xs-9 mr-xs-1" />

        <ScrollArea className="gap-sm-2 flex flex-1 flex-col">
          <FiltersSection type="trials" filters={filters} surface="paper" onChange={handleChangeFilters} />
        </ScrollArea>
      </div>

      {/* RIGHT SIDE */}
      <div className="relative flex-1">
        <ListHeader
          title={t('genshin.label.trials')}
          itemCount={listedTrials.length}
          filterCount={filterCount}
          search={filters.search}
          surface="paper"
          className="-top-xs-4 absolute left-0 z-10 -translate-y-full"
        />

        <ScrollArea className="pr-xs-5! h-full overflow-y-scroll!">
          {listedTrials.length === 0 ? (
            <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noTrials')}</p>
          ) : (
            <ul className="gap-xs-5 py-xs-0 flex flex-wrap">
              {listedTrials.map((trial) => (
                <li key={trial.id}>
                  {trial.ghostly ? (
                    <GhostlyItem className="w-xl-0" onTimeout={() => setGhostTrials({})}>
                      <DomainTrialItem trial={trial} control={control} editing={false} search={filters.search} />
                    </GhostlyItem>
                  ) : (
                    <DomainTrialItem
                      trial={trial}
                      control={control}
                      editing={editing}
                      search={filters.search}
                      className="w-xl-0"
                    />
                  )}
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>
      </div>
    </Modal>
  )
}
