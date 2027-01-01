import { AppDrawer, TeamCard, type Filters, type TeamCardHandle } from '@app-shared/components'
import {
  GENSHIN_BOSSES,
  GENSHIN_DOMAINS,
  GENSHIN_ELEMENTS,
  GENSHIN_NATIONS,
  GENSHIN_WEAPON_TYPES,
  TEAM_SIZES,
} from '@app-shared/data'
import { type TeamData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { getTrialName } from '@app-shared/utils/genshin-utils'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useTeamListing } from '@app-shared/utils/use-team-listing'
import { useUrlFilters } from '@app-shared/utils/use-url-filters'
import { useUserTags } from '@app-shared/utils/use-user-tags'
import { countFilters } from '@app-shared/utils/various'
import { IconButton } from '@design-system'
import { PlusIcon } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useOutletContext } from 'react-router'
import { PageTemplate, type TabNavItem } from '../_shared/page-template'
import { ViewNavProvider } from '../_shared/view-nav-provider'
import { packBossViewId, packDomainViewId, unpackDomainViewId } from '../_shared/view-nav-utils'
import { PAGE_BASE_VIEW_IDS } from './_config'
import { TeamListing } from './_partials/team-listing'

export default function Page() {
  const { t } = useTranslation()
  const { navbarRef } = useOutletContext<{ navbarRef: HTMLElement | null }>()
  const setGenshinTeam = useUserDataStore((state) => state.setGenshinTeam)
  const { tagOptions } = useUserTags()
  const [previewTeamId, setPreviewTeamId] = useState<string | undefined>(undefined)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [emptyTeams, setEmptyTeams] = useState<TeamData[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)
  const canScrollRef = useRef(false)
  const [filters, setFilters] = useUrlFilters({
    elements: GENSHIN_ELEMENTS,
    nations: GENSHIN_NATIONS,
    weaponTypes: GENSHIN_WEAPON_TYPES,
    teamSizes: TEAM_SIZES,
    tags: tagOptions,
    search: '',
  })
  const { allTeams, listedTeams, sortTeams } = useTeamListing(filters)
  const previewTeam = [...allTeams, ...emptyTeams].find((team) => team.id === previewTeamId)
  const cardRef = useRef<TeamCardHandle>(null)
  const isEmptyPreview = emptyTeams.some((team) => team.id === previewTeamId)
  const currTeams = [...listedTeams, ...emptyTeams]

  const filterCount = countFilters(filters)
  const topBarFilters: Filters = { search: filters.search, elements: filters.elements }
  const sectionFilters: Filters = {
    nations: filters.nations,
    charStatuses: filters.charStatuses,
    weaponTypes: filters.weaponTypes,
    teamSizes: filters.teamSizes,
    tags: filters.tags,
  }

  const teamViewIds = useMemo(() => {
    const domainViewIds = GENSHIN_DOMAINS //
      .filter(({ trials }) => trials.some(({ id }) => allTeams.some((team) => team.domainTrials?.[id] !== undefined)))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(({ id }) => packDomainViewId(id))
    const bossViewIds = GENSHIN_BOSSES //
      .filter(({ id }) => allTeams.some((team) => team.bossFights?.[id] !== undefined))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(({ id }) => packBossViewId(id))
    return [...PAGE_BASE_VIEW_IDS, ...domainViewIds, ...bossViewIds]
  }, [allTeams])

  useClickOutside({
    enabled: isPreviewOpen,
    insiders: [
      '[data-characters-modal]',
      '[data-team-delete-modal]',
      '[data-team-item]',
      '[data-trials-modal]',
      '[data-new-team-button]',
      '[data-app-drawer]',
    ],
    callback: () => !cardRef.current?.attemptClose(),
  })

  const handleChangeFilters = (newFilters: Filters) => setFilters({ ...filters, ...newFilters })

  const handleClickTeam = (team: TeamData) => {
    if (isPreviewOpen) {
      const closed = cardRef.current?.attemptClose()
      if (previewTeamId === team.id || closed === false) return
    }
    setPreviewTeamId(team.id)
    setIsPreviewOpen(true)
  }

  const handleSaveTeam = (team: TeamData) => {
    if (!previewTeamId) return
    setGenshinTeam(previewTeamId, null)
    setGenshinTeam(team.id, team)
    setPreviewTeamId(team.id)
    setEmptyTeams((state) => state.filter((emptyTeam) => emptyTeam.id !== previewTeamId))
  }

  const handleDeleteTeam = (team: TeamData) => {
    const isEmptyTeam = emptyTeams.some((emptyTeam) => emptyTeam.id === team.id)
    if (isEmptyTeam) {
      setEmptyTeams((state) => state.filter((emptyTeam) => emptyTeam.id !== team.id))
    } else {
      setGenshinTeam(team.id, null)
    }
    setPreviewTeamId(undefined)
    setIsPreviewOpen(false)
  }

  const handleClickNewTeam = () => {
    if (isPreviewOpen && cardRef.current && !cardRef.current.attemptClose()) return
    canScrollRef.current = true
    const id = `empty-team-${emptyTeams.length}`
    setEmptyTeams((state) => [...state, { id, name: '', charIds: [] }])
    setPreviewTeamId(id)
    setIsPreviewOpen(true)
  }

  useEffect(() => {
    if (!canScrollRef.current) return
    canScrollRef.current = false
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [emptyTeams])

  return (
    <ViewNavProvider viewIds={teamViewIds}>
      <PageTemplate
        type="team"
        title={t('genshin.label.teams')}
        itemCount={currTeams.length}
        filterCount={filterCount}
        topBarFilters={topBarFilters}
        sectionFilters={sectionFilters}
        getTabItems={(viewId) => {
          const selectedDomainId = unpackDomainViewId(viewId)
          const selectedDomain = GENSHIN_DOMAINS.find(({ id }) => id === selectedDomainId)
          return selectedDomain?.trials.map((trial): TabNavItem => ({ id: trial.id, name: getTrialName(trial) }))
        }}
        listing={
          <>
            <TeamListing
              teams={currTeams}
              teamsPool={allTeams}
              sortItems={sortTeams}
              selectedTeamId={isPreviewOpen ? previewTeamId : undefined}
              scrollRef={scrollRef}
              search={filters.search}
              centered={Boolean(navbarRef)}
              onClickItem={handleClickTeam}
            />

            <IconButton
              tooltip={t('genshin.action.createNewTeam')}
              variant="primary"
              size="xl"
              floating
              className="bottom-xs-3 right-xs-8 z-sticky absolute!"
              data-new-team-button
              onClick={handleClickNewTeam}
            >
              <PlusIcon aria-hidden className="h-sm-1 w-sm-1" />
            </IconButton>
          </>
        }
        drawer={
          <AppDrawer opened={isPreviewOpen} viewport={navbarRef ? 'mobile' : 'desktop'} position="right">
            {previewTeam && (
              <TeamCard
                ref={cardRef}
                team={previewTeam}
                opened={isPreviewOpen}
                mobile={Boolean(navbarRef)}
                editing={isEmptyPreview}
                unsaved={isEmptyPreview}
                className="h-full"
                onSave={handleSaveTeam}
                onClose={() => setIsPreviewOpen(false)}
                onDelete={handleDeleteTeam}
              />
            )}
          </AppDrawer>
        }
        navbarRef={navbarRef}
        onChangeFilters={handleChangeFilters}
      />
    </ViewNavProvider>
  )
}
