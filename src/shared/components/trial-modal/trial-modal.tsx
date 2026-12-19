import { Modal, ScrollArea } from '@design-system'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { GENSHIN_CHARACTERS_BY_ID } from '../../data'
import { type BossFightData } from '../../state/types'
import { useUserDataStore } from '../../state/use-user-data'
import { unpackTeamId } from '../../state/utils'
import { useBossListing } from '../../utils/use-boss-listing'
import { useDomainTrialListing, type TrialHistory } from '../../utils/use-domain-trial-listing'
import { countFilters, formatTime, parseTime } from '../../utils/various'
import { ModalTitle } from '../_shared/modal-title'
import { TrialsSummary } from '../_shared/trials-summary'
import { FiltersSection, type Filters } from '../filters-section/filters-section'
import { GhostlyItem } from '../ghostly-item/ghostly-item'
import { ListHeader } from '../list-header/list-header'
import { BossFightItem } from './_partials/boss-fight-item'
import { DomainTrialItem } from './_partials/domain-trial-item'

type BossFightHistory = {
  prev: BossFightData
  next: BossFightData
}

export type TrialsModalType = 'domain' | 'boss'

export interface TrialsModalProps {
  type: TrialsModalType
  opened: boolean
  title: string
  teamId: string
  onClose?: () => void
}

export const TrialModal = (props: TrialsModalProps) => {
  const { type, opened, title, teamId, onClose } = props
  const { t } = useTranslation()
  const userDomainTrials = useUserDataStore((state) => state.userData?.genshin?.teams?.[teamId]?.domainTrials)
  const userBossFights = useUserDataStore((state) => state.userData?.genshin?.teams?.[teamId]?.bossFights)
  const setGenshinTeam = useUserDataStore((state) => state.setGenshinTeam)
  const [filters, setFilters] = useState<Filters>({
    elements: [],
    nations: [],
    bossTypes: [],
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
  const [ghostBossFights, setGhostBossFights] = useState<Record<string, BossFightHistory>>({})
  const { allTrials, listedTrials } = useDomainTrialListing({ filters, teamId, ghostTrials })
  const { allBosses, listedBosses } = useBossListing(filters)
  const allBossFights: BossFightData[] = allBosses.map((boss) => ({
    ...boss,
    time: userBossFights?.[boss.id],
  }))
  const listedBossFights: BossFightData[] = listedBosses.map((boss) => {
    const ghostFight = ghostBossFights[boss.id]
    return {
      ...boss,
      time: ghostFight ? ghostFight.next.time : userBossFights?.[boss.id],
      ghostly: Boolean(ghostFight),
    }
  })
  const filterCount = countFilters(filters)
  const teamMembers = unpackTeamId(teamId).flatMap((id) => GENSHIN_CHARACTERS_BY_ID[id] ?? [])

  const getDefaultValues = () => {
    const items = type === 'domain' ? allTrials : allBossFights
    return Object.fromEntries(items.map(({ id, time }) => [id, formatTime(time) ?? '']))
  }

  const handleChangeFilters = (nextFilters: Filters) => {
    setFilters({
      elements: nextFilters.elements ?? [],
      nations: nextFilters.nations ?? [],
      bossTypes: nextFilters.bossTypes ?? [],
      trialStates: nextFilters.trialStates ?? [],
      domainTypes: nextFilters.domainTypes ?? [],
      search: nextFilters.search ?? '',
    })
    setGhostTrials({})
    setGhostBossFights({})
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
      const editedTrials = allTrials
        .filter((trial) => trial.time !== parsedTimes[trial.id])
        .map((prev): TrialHistory => ({ prev, next: { ...prev, time: parsedTimes[prev.id], ghostly: true } }))
      setGenshinTeam(teamId, { ...currentTeam, domainTrials: parsedTimes })
      setGhostTrials(Object.fromEntries(editedTrials.map(({ prev, next }) => [prev.id, { prev, next }])))
    } else {
      const editedBossFights = allBossFights
        .filter((boss) => boss.time !== parsedTimes[boss.id])
        .map((prev): BossFightHistory => ({
          prev,
          next: { ...prev, time: parsedTimes[prev.id], ghostly: true },
        }))
      setGenshinTeam(teamId, { ...currentTeam, bossFights: parsedTimes })
      setGhostBossFights(Object.fromEntries(editedBossFights.map(({ prev, next }) => [prev.id, { prev, next }])))
    }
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
          subtitle={t(type === 'domain' ? 'genshin.label.domainTrials' : 'genshin.label.bossFights')}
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
        <TrialsSummary
          type={type}
          trials={type === 'domain' ? userDomainTrials : userBossFights}
          variant="header"
          className="mt-xs-5 mb-xs-9 mr-xs-1"
        />

        <ScrollArea className="gap-sm-2 flex flex-1 flex-col">
          <FiltersSection
            type={type === 'domain' ? 'trials' : 'bosses'}
            filters={filters}
            surface="paper"
            onChange={handleChangeFilters}
          />
        </ScrollArea>
      </div>

      {/* RIGHT SIDE */}
      <div className="relative flex-1">
        <ListHeader
          title={t(type === 'domain' ? 'genshin.label.trials' : 'genshin.label.bosses')}
          itemCount={type === 'domain' ? listedTrials.length : listedBossFights.length}
          filterCount={filterCount}
          search={filters.search}
          surface="paper"
          className="-top-xs-4 absolute left-0 z-10 -translate-y-full"
        />

        <ScrollArea className="pr-xs-5! h-full overflow-y-scroll!">
          {(type === 'domain' ? listedTrials.length : listedBossFights.length) === 0 ? (
            <p className="text-size-sm text-color-text-subtle">
              {t(type === 'domain' ? 'genshin.notice.noTrials' : 'genshin.notice.noBosses')}
            </p>
          ) : (
            <ul className="gap-xs-5 py-xs-0 flex flex-wrap">
              {type === 'domain'
                ? listedTrials.map((trial) => (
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
                  ))
                : listedBossFights.map((boss) => (
                    <li key={boss.id}>
                      {boss.ghostly ? (
                        <GhostlyItem className="w-xl-0" onTimeout={() => setGhostBossFights({})}>
                          <BossFightItem boss={boss} control={control} editing={false} search={filters.search} />
                        </GhostlyItem>
                      ) : (
                        <BossFightItem
                          boss={boss}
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
