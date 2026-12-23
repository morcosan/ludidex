import { GENSHIN_BOSSES, GENSHIN_DOMAINS } from '@app-shared/data'
import { getTrialName } from '@app-shared/utils/genshin-utils'
import { createContext, useCallback, useContext, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useSearchParams } from 'react-router'
import {
  type BaseViewId,
  type BossViewId,
  type DomainViewId,
  packBossViewId,
  packDomainViewId,
  VIEW_TAB_URL_KEY,
  VIEW_URL_KEY,
  type ViewId,
  type ViewNavFolder,
  type ViewNavFolderId,
  type ViewNavItem,
} from './view-nav-utils'

/**
 * Context
 */
type Store = {
  viewId: ViewId
  viewName: string
  tabParam: string | null
  viewItems: ViewNavItem[]
  viewFolders: ViewNavFolder[]
  getViewHref: (id: ViewId) => string
  handleTabChange: (newTab: string) => void
}
const Context = createContext<Store>({
  viewId: 'default',
  viewName: '',
  tabParam: null,
  viewItems: [],
  viewFolders: [],
  getViewHref: () => '',
  handleTabChange: () => {},
})
const useViewNavContext = <T extends ViewId = ViewId>() => useContext(Context) as Store & { viewId: T }

/**
 * Provider
 */
interface Props<T extends ViewId> extends ReactProps {
  viewIds: T[]
}
const ViewNavProvider = <T extends ViewId>(props: Props<T>) => {
  const { viewIds, children } = props
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const viewParam = searchParams.get(VIEW_URL_KEY)
  const tabParam = searchParams.get(VIEW_TAB_URL_KEY)

  const viewId = useMemo(() => {
    const isValidView = (param: string | null): param is T => !!param && viewIds.some((id) => id === param)
    return isValidView(viewParam) ? viewParam : 'default'
  }, [viewIds, viewParam])

  const baseViewItems = useMemo((): ViewNavItem<BaseViewId>[] => {
    const getTierLabel = (label: string) => `${t('general.label.tierList')}: ${label}`
    const getSortLabel = (label: string) => `${t('general.label.sorting')}: ${label}`
    return [
      { id: 'default', name: `${t('general.label.listing')} (${t('general.label.default')})` },
      { id: 'rating', name: t('general.label.rating') },
      { id: 'status', name: t('general.label.status') },
      { id: 'tier-main-dps', name: getTierLabel(t('genshin.label.mainDps')) },
      { id: 'tier-sub-dps', name: getTierLabel(t('genshin.label.subDps')) },
      { id: 'tier-support', name: getTierLabel(t('genshin.label.support')) },
      { id: 'tier-exploration', name: getTierLabel(t('genshin.label.exploration')) },
      { id: 'tier-synergy', name: getTierLabel(t('general.label.synergy')) },
      { id: 'tier-story', name: getTierLabel(t('general.label.story')) },
      { id: 'tier-aesthetic', name: getTierLabel(t('general.label.aesthetic')) },
      { id: 'tier-personality', name: getTierLabel(t('general.label.personality')) },
      { id: 'tier-affinity', name: getTierLabel(t('general.label.affinity')) },
      { id: 'sort-boss-fight-victory', name: getSortLabel(t('genshin.label.bossFightVictories')) },
      { id: 'sort-boss-fight-defeat', name: getSortLabel(t('genshin.label.bossFightDefeats')) },
      { id: 'sort-domain-trial-victory', name: getSortLabel(t('genshin.label.domainTrialVictories')) },
      { id: 'sort-domain-trial-defeat', name: getSortLabel(t('genshin.label.domainTrialDefeats')) },
      { id: 'sort-team-defeat', name: getSortLabel(t('genshin.label.teamDefeat')) },
      { id: 'sort-team-defeat-partial', name: getSortLabel(t('genshin.label.teamDefeatPartial')) },
      { id: 'sort-team-victory', name: getSortLabel(t('genshin.label.teamVictory')) },
      { id: 'sort-team-victory-full', name: getSortLabel(t('genshin.label.teamVictoryFull')) },
      { id: 'sort-team-victory-partial', name: getSortLabel(t('genshin.label.teamVictoryPartial')) },
      { id: 'sort-stats-level', name: getSortLabel(t('general.label.level')) },
      { id: 'sort-stats-consts', name: getSortLabel(t('genshin.label.constellations')) },
      { id: 'sort-stats-talents', name: getSortLabel(t('genshin.label.talents')) },
      { id: 'sort-stats-hp', name: getSortLabel(t('genshin.stats.hp')) },
      { id: 'sort-stats-atk', name: getSortLabel(t('genshin.stats.atk')) },
      { id: 'sort-stats-def', name: getSortLabel(t('genshin.stats.def')) },
      { id: 'sort-stats-em', name: getSortLabel(t('genshin.stats.em')) },
      { id: 'sort-stats-er', name: getSortLabel(t('genshin.stats.er')) },
      { id: 'sort-stats-crit-rate', name: getSortLabel(t('genshin.stats.critRate')) },
      { id: 'sort-stats-crit-dmg', name: getSortLabel(t('genshin.stats.critDmg')) },
      { id: 'sort-stats-base-attack', name: getSortLabel(t('genshin.stats.baseAttackLv10')) },
    ]
  }, [t])

  const bossViewItems = useMemo(() => {
    return GENSHIN_BOSSES.map(({ id, name, fullNames }): ViewNavItem<BossViewId> => ({
      id: packBossViewId(id),
      name: t('genshin.format.bossView', { name }),
      names: fullNames,
      folderId: 'bosses',
    }))
  }, [t])

  const domainViewItems = useMemo(() => {
    return GENSHIN_DOMAINS.map(({ id, name, trials }): ViewNavItem<DomainViewId> => ({
      id: packDomainViewId(id),
      name: t('genshin.format.domainView', { name }),
      names: trials.map((trial) => getTrialName(trial)),
      folderId: 'domains',
    }))
  }, [t])

  const allViewItems = useMemo(() => {
    return [...baseViewItems, ...bossViewItems, ...domainViewItems]
  }, [baseViewItems, bossViewItems, domainViewItems])

  const viewItems = useMemo(() => {
    return viewIds.map((id: T): ViewNavItem<T> => {
      const item = allViewItems.find((other) => other.id === id)
      const folderId = ((): ViewNavFolderId | undefined => {
        if (id.startsWith('tier-')) return 'tierlists'
        if (id.startsWith('sort-stats-')) return 'stats'
        if (id === 'sort-boss-fight-victory' || id === 'sort-boss-fight-defeat') return 'bosses'
        if (id === 'sort-domain-trial-victory' || id === 'sort-domain-trial-defeat') return 'domains'
      })()
      return {
        id,
        name: item?.name || '',
        names: item?.names,
        folderId: item?.folderId || folderId,
      }
    })
  }, [allViewItems, viewIds])

  const viewFolders = useMemo(
    (): ViewNavFolder[] => [
      { id: 'tierlists', name: t('general.label.tierListViews'), expand: true },
      { id: 'bosses', name: t('genshin.label.bossViews'), expand: false },
      { id: 'domains', name: t('genshin.label.domainViews'), expand: false },
      { id: 'stats', name: t('general.label.statsViews'), expand: false },
    ],
    [t],
  )

  const getViewHref = useCallback(
    (id: ViewId) => {
      const params = new URLSearchParams(searchParams)
      params.delete(VIEW_TAB_URL_KEY)
      params.set(VIEW_URL_KEY, id)
      return `${pathname}?${params}`
    },
    [pathname, searchParams],
  )

  const handleTabChange = useCallback(
    (newTab: string) => {
      setSearchParams((params) => {
        params.set(VIEW_TAB_URL_KEY, newTab)
        return params
      })
    },
    [setSearchParams],
  )

  const store: Store = useMemo(
    () => ({
      tabParam,
      viewFolders,
      viewId,
      viewItems,
      viewName: viewItems.find((item) => item.id === viewId)?.name || '',
      getViewHref,
      handleTabChange,
    }),
    [tabParam, viewFolders, viewId, viewItems, getViewHref, handleTabChange],
  )

  return <Context.Provider value={store}>{children}</Context.Provider>
}

/**
 * Export
 */
// eslint-disable-next-line react-refresh/only-export-components
export { useViewNavContext, ViewNavProvider }
