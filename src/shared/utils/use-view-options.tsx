import { ArrowDownWideNarrowIcon, GripIcon, SwordsIcon } from 'lucide-react'
import { type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { RatingIcon } from '../components/rating-icon/rating-icon'
import { StatusIcon } from '../components/status-icon/status-icon'
import { TierListIcon } from '../components/tier-list-icon/tier-list-icon'
import { GENSHIN_DOMAIN_IDS, GENSHIN_DOMAINS, getTrialName } from '../data'

export const VIEW_URL_KEY = 'view'
export const TAB_URL_KEY = 'tab'

export const VIEW_TYPES = [
  'default',
  'rating',
  'status',
  'tier-main-dps',
  'tier-sub-dps',
  'tier-support',
  'tier-exploration',
  'tier-story',
  'tier-personality',
  'tier-synergy',
  'tier-aesthetic',
  'tier-affinity',
  'sort-boss-fight-victory',
  'sort-boss-fight-defeat',
  'sort-domain-trial-victory',
  'sort-domain-trial-defeat',
  'sort-team-defeat',
  'sort-team-defeat-partial',
  'sort-team-victory',
  'sort-team-victory-full',
  'sort-team-victory-partial',
  'sort-level',
  'sort-consts',
  'sort-talents',
  'sort-hp',
  'sort-atk',
  'sort-def',
  'sort-em',
  'sort-er',
  'sort-crit-rate',
  'sort-crit-dmg',
  'sort-base-attack',
] as const

export type DomainViewType = (typeof GENSHIN_DOMAIN_IDS)[number]
export type ViewType = (typeof VIEW_TYPES)[number] | DomainViewType

export interface ViewOption<T extends ViewType> {
  value: T
  label: string
  icon: ReactNode
  labels?: string[]
}

interface UseViewOptionsProps<T extends ViewType> {
  viewTypes: readonly T[]
  defaultView: T
}

export const useViewOptions = <T extends ViewType>(props: UseViewOptionsProps<T>) => {
  const { viewTypes, defaultView } = props
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const viewParam = searchParams.get(VIEW_URL_KEY)
  const tabParam = searchParams.get(TAB_URL_KEY)

  const getTierLabel = (label: string) => `${t('general.label.tierList')}: ${label}`
  const getSortLabel = (label: string) => `${t('general.label.sorting')}: ${label}`

  const tierIcon = <TierListIcon value="S" />
  const sortIcon = <ArrowDownWideNarrowIcon strokeWidth={1.5} aria-hidden className="h-xs-9 w-xs-9" />

  const baseViewOptions: ViewOption<ViewType>[] = [
    {
      value: 'default',
      label: `${t('general.label.listing')} (${t('general.label.default')})`,
      icon: <GripIcon aria-hidden className="h-xs-8 w-xs-8" />,
    },
    { value: 'rating', label: t('general.label.rating'), icon: <RatingIcon value={10} /> },
    { value: 'status', label: t('general.label.status'), icon: <StatusIcon value="main" /> },
    { value: 'tier-main-dps', label: getTierLabel(t('genshin.label.mainDps')), icon: tierIcon },
    { value: 'tier-sub-dps', label: getTierLabel(t('genshin.label.subDps')), icon: tierIcon },
    { value: 'tier-support', label: getTierLabel(t('genshin.label.support')), icon: tierIcon },
    { value: 'tier-exploration', label: getTierLabel(t('genshin.label.exploration')), icon: tierIcon },
    { value: 'tier-synergy', label: getTierLabel(t('general.label.synergy')), icon: tierIcon },
    { value: 'tier-story', label: getTierLabel(t('general.label.story')), icon: tierIcon },
    { value: 'tier-aesthetic', label: getTierLabel(t('general.label.aesthetic')), icon: tierIcon },
    { value: 'tier-personality', label: getTierLabel(t('general.label.personality')), icon: tierIcon },
    { value: 'tier-affinity', label: getTierLabel(t('general.label.affinity')), icon: tierIcon },
    { value: 'sort-boss-fight-victory', label: getSortLabel(t('genshin.label.bossFightVictories')), icon: sortIcon },
    { value: 'sort-boss-fight-defeat', label: getSortLabel(t('genshin.label.bossFightDefeats')), icon: sortIcon },
    // prettier-ignore
    { value: 'sort-domain-trial-victory', label: getSortLabel(t('genshin.label.domainTrialVictories')), icon: sortIcon },
    { value: 'sort-domain-trial-defeat', label: getSortLabel(t('genshin.label.domainTrialDefeats')), icon: sortIcon },
    { value: 'sort-team-defeat', label: getSortLabel(t('genshin.label.teamDefeat')), icon: sortIcon },
    { value: 'sort-team-defeat-partial', label: getSortLabel(t('genshin.label.teamDefeatPartial')), icon: sortIcon },
    { value: 'sort-team-victory', label: getSortLabel(t('genshin.label.teamVictory')), icon: sortIcon },
    { value: 'sort-team-victory-full', label: getSortLabel(t('genshin.label.teamVictoryFull')), icon: sortIcon },
    { value: 'sort-team-victory-partial', label: getSortLabel(t('genshin.label.teamVictoryPartial')), icon: sortIcon },
    { value: 'sort-level', label: getSortLabel(t('general.label.level')), icon: sortIcon },
    { value: 'sort-consts', label: getSortLabel(t('genshin.label.constellations')), icon: sortIcon },
    { value: 'sort-talents', label: getSortLabel(t('genshin.label.talents')), icon: sortIcon },
    { value: 'sort-hp', label: getSortLabel(t('genshin.stats.hp')), icon: sortIcon },
    { value: 'sort-atk', label: getSortLabel(t('genshin.stats.atk')), icon: sortIcon },
    { value: 'sort-def', label: getSortLabel(t('genshin.stats.def')), icon: sortIcon },
    { value: 'sort-em', label: getSortLabel(t('genshin.stats.em')), icon: sortIcon },
    { value: 'sort-er', label: getSortLabel(t('genshin.stats.er')), icon: sortIcon },
    { value: 'sort-crit-rate', label: getSortLabel(t('genshin.stats.critRate')), icon: sortIcon },
    { value: 'sort-crit-dmg', label: getSortLabel(t('genshin.stats.critDmg')), icon: sortIcon },
    { value: 'sort-base-attack', label: getSortLabel(t('genshin.stats.baseAttackLv10')), icon: sortIcon },
  ]

  const domainViewOptions = GENSHIN_DOMAINS.map(({ id, name, trials }): ViewOption<DomainViewType> => ({
    value: id,
    label: `Domain: ${name}`,
    labels: trials.map((trial) => getTrialName(trial)),
    icon: <SwordsIcon strokeWidth={1.5} aria-hidden className="h-xs-8 w-xs-8" />,
  }))

  const allViewOptions: ViewOption<ViewType>[] = [...baseViewOptions, ...domainViewOptions]

  const viewOptions = viewTypes.map((value): ViewOption<T> => {
    const option = allViewOptions.find((other) => other.value === value)
    return {
      value,
      label: option?.label || '',
      labels: option?.labels,
      icon: option?.icon,
    }
  })

  const isValidView = (value: string | null): value is T => {
    return !!value && viewTypes.some((viewType) => viewType === value)
  }

  const viewType = isValidView(viewParam) ? viewParam : defaultView
  const viewLabel = viewOptions.find((option) => option.value === viewType)?.label

  const handleViewChange = (newViewType: T) => {
    setSearchParams((params) => {
      params.set(VIEW_URL_KEY, newViewType)
      return params
    })
  }

  const handleTabChange = (newTab: string) => {
    setSearchParams((params) => {
      params.set(TAB_URL_KEY, newTab)
      return params
    })
  }

  return { viewType, tabParam, viewOptions, viewLabel, handleViewChange, handleTabChange }
}
