const GENSHIN_ELEMENTS = ['anemo', 'geo', 'electro', 'dendro', 'hydro', 'pyro', 'cryo'] as const
const GENSHIN_ELEMENT_TYPES = [...GENSHIN_ELEMENTS, 'physical', 'dynamic'] as const

const GENSHIN_ELEMENT_REACTIONS = [
  'aggravate',
  'bloom',
  'burgeon',
  'burning',
  'crystallize',
  'electrocharge',
  'freeze',
  'hyperbloom',
  'lunar',
  'lunarbloom',
  'lunarcharge',
  'lunarcrystallize',
  'melt',
  'overload',
  'quicken',
  'shatter',
  'spread',
  'stellar',
  'stellarconduct',
  'stellarswirl',
  'superconduct',
  'swirl',
  'swirlcryo',
  'swirlelectro',
  'swirlhydro',
  'swirlpyro',
  'vaporize',
] as const

const GENSHIN_REACTION_ELEMENTS: Record<GenshinElementReaction, GenshinElement[]> = {
  aggravate: ['dendro', 'electro'],
  bloom: ['dendro', 'hydro'],
  burgeon: ['hydro', 'dendro', 'pyro'],
  burning: ['dendro', 'pyro'],
  crystallize: ['electro', 'hydro', 'pyro', 'cryo', 'geo'],
  electrocharge: ['hydro', 'electro'],
  freeze: ['hydro', 'cryo'],
  hyperbloom: ['hydro', 'dendro', 'electro'],
  lunar: ['hydro', 'dendro', 'electro', 'geo'],
  lunarbloom: ['hydro', 'dendro'],
  lunarcharge: ['hydro', 'electro'],
  lunarcrystallize: ['hydro', 'geo'],
  melt: ['cryo', 'pyro'],
  overload: ['electro', 'pyro'],
  quicken: ['electro', 'dendro'],
  shatter: ['hydro', 'cryo', 'geo'],
  spread: ['electro', 'dendro'],
  stellar: ['cryo', 'electro', 'anemo'],
  stellarconduct: ['cryo', 'electro'],
  stellarswirl: ['cryo', 'anemo'],
  superconduct: ['electro', 'cryo'],
  swirl: ['electro', 'hydro', 'pyro', 'cryo', 'anemo'],
  swirlcryo: ['cryo', 'anemo'],
  swirlelectro: ['electro', 'anemo'],
  swirlhydro: ['hydro', 'anemo'],
  swirlpyro: ['pyro', 'anemo'],
  vaporize: ['pyro', 'hydro'],
}

const GENSHIN_WEAPON_TYPES = ['sword', 'claymore', 'polearm', 'catalyst', 'bow'] as const

const GENSHIN_NATIONS = [
  'mondstadt',
  'liyue',
  'inazuma',
  'sumeru',
  'fontaine',
  'natlan',
  'nodkrai',
  'snezhnaya',
  'other',
] as const

const GENSHIN_ENEMY_MOVEMENTS = [
  'walking',
  'floating',
  'flying',
  'walkflying',
  'floatflying',
  'burrowing',
  'burrowflying',
  'swimming',
  'none',
] as const

const GENSHIN_ENEMY_WEAKNESSES = [
  ...GENSHIN_ELEMENTS,
  ...GENSHIN_ELEMENT_REACTIONS,
  ...GENSHIN_WEAPON_TYPES,
  'plunge',
  'projectiles',
  'shield',
  'heal',
] as const

// prettier-ignore
const GENSHIN_ELEMENT_COLORS: Record<GenshinElementType, { bg: string; fg: string }> = {
  anemo:    { bg: 'oklch(75.8% 0.104 178)', fg: 'oklch(74% 0.180 165)' },
  geo:      { bg: 'oklch(79.9% 0.145 85)',  fg: 'oklch(78% 0.180 75)'  },
  electro:  { bg: 'oklch(69.0% 0.104 304)', fg: 'oklch(66% 0.270 312)' },
  dendro:   { bg: 'oklch(77.8% 0.170 126)', fg: 'oklch(68% 0.210 128)' },
  hydro:    { bg: 'oklch(67.5% 0.142 250)', fg: 'oklch(60% 0.185 255)' },
  pyro:     { bg: 'oklch(67.7% 0.166 36)',  fg: 'oklch(66% 0.240 33)'  },
  cryo:     { bg: 'oklch(88.7% 0.050 214)', fg: 'oklch(78% 0.110 195)' },
  physical: { bg: 'oklch(70% 0.010 260)',   fg: 'oklch(60% 0.020 260)' },
  dynamic:  { bg: 'oklch(74% 0.130 355)',   fg: 'oklch(68% 0.250 355)' },
} as const

const WEEK_DAYS_KEYS = [1, 2, 3, 4, 5, 6, 7] as const

type GenshinElement = (typeof GENSHIN_ELEMENTS)[number]
type GenshinElementType = (typeof GENSHIN_ELEMENT_TYPES)[number]
type GenshinElementReaction = (typeof GENSHIN_ELEMENT_REACTIONS)[number]
type GenshinWeaponType = (typeof GENSHIN_WEAPON_TYPES)[number]
type GenshinNation = (typeof GENSHIN_NATIONS)[number]
type GenshinEnemyMovement = (typeof GENSHIN_ENEMY_MOVEMENTS)[number]
type GenshinEnemyWeakness = (typeof GENSHIN_ENEMY_WEAKNESSES)[number]
type WeekdayKey = (typeof WEEK_DAYS_KEYS)[number]
type WeekdayName = Record<WeekdayKey, string>

export {
  GENSHIN_ELEMENTS,
  GENSHIN_ELEMENT_COLORS,
  GENSHIN_ELEMENT_REACTIONS,
  GENSHIN_ELEMENT_TYPES,
  GENSHIN_ENEMY_MOVEMENTS,
  GENSHIN_ENEMY_WEAKNESSES,
  GENSHIN_NATIONS,
  GENSHIN_REACTION_ELEMENTS,
  GENSHIN_WEAPON_TYPES,
  WEEK_DAYS_KEYS,
  type GenshinElement,
  type GenshinElementReaction,
  type GenshinElementType,
  type GenshinEnemyMovement,
  type GenshinEnemyWeakness,
  type GenshinNation,
  type GenshinWeaponType,
  type WeekdayKey,
  type WeekdayName,
}
