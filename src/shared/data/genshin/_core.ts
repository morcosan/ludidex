export type GenshinElement = 'anemo' | 'geo' | 'electro' | 'dendro' | 'hydro' | 'pyro' | 'cryo'
export const GENSHIN_ELEMENTS: GenshinElement[] = [
  'anemo',
  'geo',
  'electro',
  'dendro',
  'hydro',
  'pyro',
  'cryo',
] as const

export type GenshinElementType =
  'anemo' | 'geo' | 'electro' | 'dendro' | 'hydro' | 'pyro' | 'cryo' | 'physical' | 'dynamic'
export const GENSHIN_ELEMENT_TYPES: GenshinElementType[] = [...GENSHIN_ELEMENTS, 'physical', 'dynamic'] as const

export type GenshinElementReaction =
  | 'aggravate'
  | 'bloom'
  | 'burgeon'
  | 'burning'
  | 'crystallize'
  | 'electrocharge'
  | 'freeze'
  | 'hyperbloom'
  | 'lunar'
  | 'lunarbloom'
  | 'lunarcharge'
  | 'lunarcrystallize'
  | 'melt'
  | 'overload'
  | 'quicken'
  | 'shatter'
  | 'spread'
  | 'stellar'
  | 'stellarconduct'
  | 'stellarswirl'
  | 'superconduct'
  | 'swirl'
  | 'vaporize'
export const GENSHIN_ELEMENT_REACTIONS: GenshinElementReaction[] = [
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
  'vaporize',
] as const

export const GENSHIN_REACTION_ELEMENTS: Record<GenshinElementReaction, GenshinElement[]> = {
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
  vaporize: ['pyro', 'hydro'],
}

export type GenshinWeaponType = 'sword' | 'claymore' | 'polearm' | 'catalyst' | 'bow'
export const GENSHIN_WEAPON_TYPES: GenshinWeaponType[] = ['sword', 'claymore', 'polearm', 'catalyst', 'bow'] as const

export type GenshinNation =
  'mondstadt' | 'liyue' | 'inazuma' | 'sumeru' | 'fontaine' | 'natlan' | 'nodkrai' | 'snezhnaya' | 'other'
export const GENSHIN_NATIONS: GenshinNation[] = [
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

export type GenshinEnemyMovement =
  'walking' | 'floating' | 'flying' | 'walkflying' | 'floatflying' | 'burrowing' | 'burrowflying' | 'swimming' | 'none'
export const GENSHIN_ENEMY_MOVEMENTS: GenshinEnemyMovement[] = [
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

// prettier-ignore
export const GENSHIN_ELEMENT_COLORS: Record<GenshinElementType, { bg: string; fg: string }> = {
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
