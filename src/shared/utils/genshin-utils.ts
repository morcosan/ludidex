import {
  GENSHIN_DOMAIN_BY_TRIAL,
  GENSHIN_ELEMENT_REACTIONS,
  GENSHIN_ELEMENTS,
  GENSHIN_WEAPON_TYPES,
  type GenshinDomainTrial,
  type GenshinElement,
  type GenshinElementReaction,
  type GenshinEnemy,
  type GenshinEnemyWeakness,
  type GenshinWeaponType,
  type TrialStatus,
  type WeekdayName,
} from '../data'
import { type BossData, type DomainData, type DomainTrialData } from '../state/types'
import { listHasSearch, sortByName } from './various'

const isElement = (value: string): value is GenshinElement => {
  return GENSHIN_ELEMENTS.includes(value as GenshinElement)
}
const isReaction = (value: string): value is GenshinElementReaction => {
  return GENSHIN_ELEMENT_REACTIONS.includes(value as GenshinElementReaction)
}
const isWeaponType = (value: GenshinEnemyWeakness): value is GenshinWeaponType => {
  return GENSHIN_WEAPON_TYPES.includes(value as GenshinWeaponType)
}

const getEnemyElements = (enemy: GenshinEnemy) => {
  const values = [...(enemy.damageTypes ?? []), ...(enemy.resistTypes ?? []), ...(enemy.shieldTypes ?? [])]
  const elements = new Set<GenshinElement>()
  values.forEach((value) => {
    if (isElement(value)) elements.add(value)
  })
  return elements
}

const getBossSubtitle = (boss: Pick<BossData, 'name' | 'fullNames'>): string => {
  const isNameAbbrev = /^(?:[a-z]\.)+$/i.test(boss.name)
  const isNamePartial = boss.name.split(' ').every((part) => boss.fullNames[0].includes(part))
  return boss.fullNames[isNamePartial || isNameAbbrev ? 1 : 0] || boss.fullNames[0]
}

const getTrialStatus = (time?: number): TrialStatus => {
  return time === undefined ? 'pending' : time === 0 ? 'defeat' : 'victory'
}
const getTrialName = (trial: GenshinDomainTrial, date = new Date()): string => {
  if (typeof trial.name === 'string') return trial.name
  const weekday = ((((date.getDay() - 1) % 7) + 7) % 7) + 1
  return trial.name[weekday as keyof WeekdayName]
}
const getTrialNames = (trial: GenshinDomainTrial): string[] => {
  return typeof trial.name === 'string' ? [trial.name] : Object.values(trial.name)
}

const enemyHasAllElements = (enemy: GenshinEnemy, elements: GenshinElement[]) => {
  const enemyElements = getEnemyElements(enemy)
  return elements.every((element) => enemyElements.has(element))
}
const domainHasAllElements = (domain: DomainData, elements: GenshinElement[]) => {
  const domainElements = new Set(domain.trials.flatMap((trial) => [...getEnemyElements(trial.enemy)]))
  return elements.every((element) => domainElements.has(element))
}

const bossHasSearch = (boss: BossData, search?: string) => listHasSearch([boss.name, ...boss.fullNames], search)
const domainHasSearch = (domain: DomainData, search?: string) => {
  const names = [domain.name, ...domain.trials.flatMap((trial) => getTrialNames(trial))]
  return listHasSearch(names, search)
}
const trialHasSearch = (trial: DomainTrialData, search?: string) => {
  const domain = GENSHIN_DOMAIN_BY_TRIAL[trial.id]
  const names = [...getTrialNames(trial), ...(domain ? [domain.name] : [])]
  return listHasSearch(names, search)
}

const sortBosses = (bosses: BossData[]) => bosses.toSorted(sortByName)
const sortDomains = (domains: DomainData[]) => domains.toSorted(sortByName)
const sortTrials = (trials: DomainTrialData[]) => {
  return trials.toSorted((a, b) => getTrialName(a).localeCompare(getTrialName(b)))
}

export {
  bossHasSearch,
  domainHasAllElements,
  domainHasSearch,
  enemyHasAllElements,
  getBossSubtitle,
  getEnemyElements,
  getTrialName,
  getTrialNames,
  getTrialStatus,
  isElement,
  isReaction,
  isWeaponType,
  sortBosses,
  sortDomains,
  sortTrials,
  trialHasSearch,
}
