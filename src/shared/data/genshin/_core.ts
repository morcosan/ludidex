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

// prettier-ignore
export const GENSHIN_ELEMENT_COLORS: Record<GenshinElementType, { bg: string; fg: string }> = {
  anemo:    { bg: 'oklch(75.8% 0.104 178)', fg: 'oklch(74% 0.180 165)' },
  geo:      { bg: 'oklch(79.9% 0.145 85)',  fg: 'oklch(78% 0.180 75)'  },
  electro:  { bg: 'oklch(69.0% 0.104 304)', fg: 'oklch(66% 0.270 312)' },
  dendro:   { bg: 'oklch(77.8% 0.170 126)', fg: 'oklch(68% 0.210 128)' },
  hydro:    { bg: 'oklch(67.5% 0.142 250)', fg: 'oklch(70% 0.185 235)' },
  pyro:     { bg: 'oklch(67.7% 0.166 36)',  fg: 'oklch(66% 0.240 33)'  },
  cryo:     { bg: 'oklch(88.7% 0.050 214)', fg: 'oklch(82% 0.140 205)' },
  physical: { bg: 'oklch(80% 0.010 260)',   fg: 'oklch(70% 0.020 260)' },
  dynamic:  { bg: 'oklch(74% 0.130 355)',   fg: 'oklch(68% 0.250 355)' },
} as const
