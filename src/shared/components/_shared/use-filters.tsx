import { Button, Tag } from '@design-system'
import { faSnowflake } from '@fortawesome/free-regular-svg-icons'
import {
  faBook,
  faDice,
  faDragon,
  faFeatherPointed,
  faHammer,
  faSkullCrossbones,
  faUser,
  faUserGroup,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CircleCheckBigIcon, SwordsIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CHARACTER_STATUSES,
  GENSHIN_BOSS_TYPES,
  GENSHIN_DOMAIN_TYPES,
  GENSHIN_ELEMENTS,
  GENSHIN_NATIONS,
  GENSHIN_WEAPON_TYPES,
  TEAM_SIZES,
  TRIAL_STATUSES,
  type CharacterStatus,
  type GenshinBossType,
  type GenshinDomainType,
  type GenshinElement,
  type GenshinNation,
  type GenshinWeaponType,
  type TeamSize,
  type TrialStatus,
  type TrialType,
} from '../../data'
import { useUserTags } from '../../utils/use-user-tags'
import { ElementLabel } from '../element-label/element-label'
import { NationLabel } from '../nation-label/nation-label'
import { SearchField } from '../search-field/search-field'
import { StatusIcon } from '../status-icon/status-icon'
import { WeaponLabel } from '../weapon-label/weapon-label'
import { FilterGroup, type FilterGroupOrder } from './filter-group'

export interface Filters {
  elements?: GenshinElement[]
  charStatuses?: CharacterStatus[]
  bossTypes?: GenshinBossType[]
  nations?: GenshinNation[]
  weaponTypes?: GenshinWeaponType[]
  domainTypes?: GenshinDomainType[]
  teamSizes?: TeamSize[]
  trialStatuses?: TrialStatus[]
  tags?: string[]
  search?: string
}

export interface FiltersProps extends ReactProps {
  type: 'character' | 'team' | 'boss' | 'domain' | 'trial'
  filters: Filters
  otherFilters?: Filters
  trialType?: TrialType
  surface?: 'glass' | 'paper'
  onChange?: (filters: Filters) => void
}

export const useFilters = (props: FiltersProps) => {
  const { type, trialType, filters, otherFilters, surface = 'glass', onChange } = props
  const { t } = useTranslation()
  const { getTagStyle, tagOptions, tagOptionsWithColor, tagOptionsWithoutColor } = useUserTags()
  const [remountKey, setRemountKey] = useState(0) // To handle clear value while debouncing
  const [showMoreTags, setShowMoreTags] = useState(false)

  const hasActiveFilters = (filters?: Filters) => {
    return (
      Boolean(filters?.elements?.length) ||
      Boolean(filters?.charStatuses?.length) ||
      Boolean(filters?.nations?.length) ||
      Boolean(filters?.weaponTypes?.length) ||
      Boolean(filters?.domainTypes?.length) ||
      Boolean(filters?.bossTypes?.length) ||
      Boolean(filters?.teamSizes?.length) ||
      Boolean(filters?.trialStatuses?.length) ||
      Boolean(filters?.tags?.length) ||
      Boolean(filters?.search)
    )
  }

  const hasFilters = hasActiveFilters(filters) || hasActiveFilters(otherFilters)

  const toggleFilter = <T,>(values: T[], item: T) => {
    return values.includes(item) ? values.filter((value) => value !== item) : [...values, item]
  }

  const handleClearFilters = () => {
    const availableFilters = { ...otherFilters, ...filters }
    onChange?.({
      ...(availableFilters.elements !== undefined && { elements: [] }),
      ...(availableFilters.nations !== undefined && { nations: [] }),
      ...(availableFilters.charStatuses !== undefined && { charStatuses: [] }),
      ...(availableFilters.weaponTypes !== undefined && { weaponTypes: [] }),
      ...(availableFilters.domainTypes !== undefined && { domainTypes: [] }),
      ...(availableFilters.bossTypes !== undefined && { bossTypes: [] }),
      ...(availableFilters.teamSizes !== undefined && { teamSizes: [] }),
      ...(availableFilters.trialStatuses !== undefined && { trialStatuses: [] }),
      ...(availableFilters.tags !== undefined && { tags: [] }),
      ...(availableFilters.search !== undefined && { search: '' }),
    })
    setRemountKey((key) => key + 1)
  }

  const renderSearch = () => {
    const searchLabel = (() => {
      if (type === 'character') return t('genshin.action.searchCharacters')
      if (type === 'team') return t('genshin.action.searchTeams')
      if (type === 'boss') return t('genshin.action.searchBosses')
      if (type === 'domain') return t('genshin.action.searchDomains')
      if (type === 'trial' && trialType === 'domain') return t('genshin.action.searchDomainTrials')
      if (type === 'trial' && trialType === 'boss') return t('genshin.action.searchBossFights')
      return ''
    })()
    return filters.search !== undefined ? (
      <SearchField
        key={remountKey}
        id="filters-search"
        value={filters.search}
        label={searchLabel}
        size="lg"
        rounded
        className={cx('flex-1', surface === 'glass' && 'bg-color-bg-region max-w-character-card')}
        onChange={(search) => onChange?.({ ...filters, search })}
      />
    ) : null
  }

  const renderElements = (order?: FilterGroupOrder, className?: string) => {
    return filters.elements ? (
      <FilterGroup
        items={GENSHIN_ELEMENTS}
        selection={filters.elements}
        order={order}
        surface={surface}
        ariaLabel={t('genshin.label.element')}
        renderItem={(element) => <ElementLabel element={element} />}
        className={className}
        onToggle={(element) => onChange?.({ ...filters, elements: toggleFilter(filters.elements!, element) })}
      />
    ) : null
  }

  const renderCharStatuses = (order?: FilterGroupOrder, className?: string) => {
    return filters.charStatuses ? (
      <FilterGroup
        items={CHARACTER_STATUSES}
        selection={filters.charStatuses}
        order={order}
        surface={surface}
        ariaLabel={t('general.label.status')}
        renderLabel={(status) => t(`genshin.status.${status}`)}
        renderIcon={(status) => <StatusIcon value={status} className="mr-xs-1" />}
        className={className}
        onToggle={(status) => onChange?.({ ...filters, charStatuses: toggleFilter(filters.charStatuses!, status) })}
      />
    ) : null
  }

  const renderWeaponTypes = (order?: FilterGroupOrder, className?: string) => {
    return filters.weaponTypes ? (
      <FilterGroup
        items={GENSHIN_WEAPON_TYPES}
        selection={filters.weaponTypes}
        order={order}
        surface={surface}
        ariaLabel={t('genshin.label.weapon')}
        renderItem={(weapon) => <WeaponLabel weapon={weapon} />}
        className={className}
        onToggle={(weapon) => onChange?.({ ...filters, weaponTypes: toggleFilter(filters.weaponTypes!, weapon) })}
      />
    ) : null
  }

  const renderNations = (order?: FilterGroupOrder, className?: string) => {
    return filters.nations ? (
      <FilterGroup
        items={
          type === 'character' || type === 'team'
            ? GENSHIN_NATIONS
            : GENSHIN_NATIONS.filter((nation) => nation !== 'other')
        }
        selection={filters.nations}
        order={order}
        surface={surface}
        ariaLabel={t('genshin.label.nation')}
        renderItem={(nation) => <NationLabel nation={nation} />}
        className={className}
        onToggle={(nation) => onChange?.({ ...filters, nations: toggleFilter(filters.nations!, nation) })}
      />
    ) : null
  }

  const renderDomainTypes = () => {
    const icons: FontIcons<GenshinDomainType> = {
      trounce: faDragon,
      blessing: faFeatherPointed,
      forgery: faHammer,
      mastery: faBook,
      onetime: faDice,
    }
    return filters.domainTypes ? (
      <FilterGroup
        items={GENSHIN_DOMAIN_TYPES}
        selection={filters.domainTypes}
        surface={surface}
        ariaLabel={t('genshin.label.domainType')}
        renderLabel={(domainType) => t(`genshin.domain.${domainType}`)}
        renderIcon={(domainType) => (
          <FontAwesomeIcon
            icon={icons[domainType]}
            aria-hidden
            className="ml-xs-0 mr-xs-1 text-size-xs text-color-text-subtle"
          />
        )}
        onToggle={(domainType) =>
          onChange?.({ ...filters, domainTypes: toggleFilter(filters.domainTypes!, domainType) })
        }
      />
    ) : null
  }

  const renderBossTypes = (order?: FilterGroupOrder, className?: string) => {
    const icons: FontIcons<GenshinBossType> = {
      normal: faDragon,
      legend: faSkullCrossbones,
      special: faSnowflake,
    }
    return filters.bossTypes ? (
      <FilterGroup
        items={GENSHIN_BOSS_TYPES}
        selection={filters.bossTypes}
        order={order}
        surface={surface}
        ariaLabel={t('genshin.label.bossType')}
        renderLabel={(bossType) => t(`genshin.bossType.${bossType}`)}
        renderIcon={(bossType) => (
          <FontAwesomeIcon
            icon={icons[bossType]}
            aria-hidden
            className={cx('ml-xs-0 text-size-xs text-color-text-subtle', bossType === 'normal' ? 'mr-xs-2' : 'mr-xs-1')}
          />
        )}
        className={className}
        onToggle={(bossType) => onChange?.({ ...filters, bossTypes: toggleFilter(filters.bossTypes!, bossType) })}
      />
    ) : null
  }

  const renderTeamSizes = () => {
    const icons = { solo: faUser, duo: faUserGroup, trio: faUsers, quad: faUsers }
    return filters.teamSizes ? (
      <FilterGroup
        items={TEAM_SIZES}
        selection={filters.teamSizes}
        surface={surface}
        ariaLabel={t('genshin.label.teamSize')}
        renderLabel={(teamSize) => t(`genshin.teamSize.${teamSize}`)}
        renderIcon={(teamSize) => (
          <FontAwesomeIcon
            icon={icons[teamSize]}
            aria-hidden
            className="ml-xs-0 mr-xs-1 text-size-xs text-color-text-subtle"
          />
        )}
        onToggle={(teamSize) => onChange?.({ ...filters, teamSizes: toggleFilter(filters.teamSizes!, teamSize) })}
      />
    ) : null
  }

  const renderTrialStatuses = (className?: string) => {
    const iconClass = 'size-xs-7 mr-xs-1 text-color-text-subtle'
    return filters.trialStatuses ? (
      <FilterGroup
        items={TRIAL_STATUSES}
        selection={filters.trialStatuses}
        surface={surface}
        ariaLabel={t('genshin.label.trialState')}
        renderLabel={(status) => t(`general.label.${status}`)}
        renderIcon={(status) => {
          if (status === 'victory') return <CircleCheckBigIcon strokeWidth={3} aria-hidden className={iconClass} />
          if (status === 'defeat') return <FontAwesomeIcon icon={faSkullCrossbones} aria-hidden className={iconClass} />
          if (status === 'pending') return <SwordsIcon strokeWidth={2.5} aria-hidden className={iconClass} />
        }}
        className={className}
        onToggle={(state) => onChange?.({ ...filters, trialStatuses: toggleFilter(filters.trialStatuses!, state) })}
      />
    ) : null
  }

  const renderTags = (className?: string) => {
    const SHOW_ALL_COUNT = 10
    const hasColoredTags = tagOptionsWithColor.length > 0
    const isCollapsible = hasColoredTags && tagOptionsWithoutColor.length > 0 && tagOptions.length > SHOW_ALL_COUNT
    const showAllTags = !isCollapsible || showMoreTags

    return filters.tags && tagOptions.length > 0 ? (
      <FilterGroup
        items={[
          ...tagOptionsWithColor,
          ...(showAllTags
            ? tagOptionsWithoutColor
            : tagOptionsWithoutColor.filter((tag) => filters.tags?.includes(tag))),
        ]}
        selection={filters.tags}
        surface={surface}
        ariaLabel={t('general.label.tags')}
        renderItem={(tag) => <Tag value={tag} size="xs" style={getTagStyle(tag)} />}
        classNames={{ button: 'px-xs-1!' }}
        footer={
          isCollapsible ? (
            <Button size="xs" variant="optional" onClick={() => setShowMoreTags((expanded) => !expanded)}>
              {showMoreTags ? t('general.action.showLess') : t('general.action.showMore')}
            </Button>
          ) : undefined
        }
        className={className}
        onToggle={(tag) => onChange?.({ ...filters, tags: toggleFilter(filters.tags!, tag) })}
      />
    ) : null
  }

  return {
    hasFilters,
    handleClearFilters,
    renderBossTypes,
    renderCharStatuses,
    renderDomainTypes,
    renderElements,
    renderNations,
    renderSearch,
    renderTags,
    renderTeamSizes,
    renderTrialStatuses,
    renderWeaponTypes,
  }
}
