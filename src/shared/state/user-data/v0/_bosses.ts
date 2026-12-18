import { z } from 'zod'
import { GENSHIN_BOSS_IDS } from '../../../data'

const GenshinBossSchema_v0 = z.object({
  rating: z.number().optional(),
  notes: z.string().optional(),
})

const GenshinBossesSchema_v0 = z.partialRecord(z.enum(GENSHIN_BOSS_IDS), GenshinBossSchema_v0)

export { GenshinBossSchema_v0, GenshinBossesSchema_v0 }
