import { type GenshinElementType, type GenshinNation } from '@app-shared/data'

export type GenshinBossType = 'standard' | 'legend'

export interface GenshinBoss {
  id: string
  name: string
  fullName: string
  type: GenshinBossType
  nation: GenshinNation
  dmgTypes: GenshinElementType[]
  resTypes: GenshinElementType[]
}

export const GENSHIN_BOSSES: GenshinBoss[] = [
  {
    id: 'ah',
    name: 'Anemo Hypostasis',
    fullName: 'Anemo Hypostasis',
    type: 'standard',
    nation: 'mondstadt',
    dmgTypes: ['anemo'],
    resTypes: ['anemo'],
  },
] as const

export const GENSHIN_BOSS_IDS = [...new Set(GENSHIN_BOSSES.map(({ id }) => id))] as const
