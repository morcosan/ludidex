import { z } from 'zod'
import {
  GENSHIN_BOSS_IDS,
  GENSHIN_CHARACTER_IDS,
  GENSHIN_DOMAIN_IDS,
  GENSHIN_ELEMENT_TYPES,
  GENSHIN_NATIONS,
  GENSHIN_WEAPON_TYPES,
  type GenshinNation,
} from '../../../data'

type GenshinNationWithIcon = Exclude<GenshinNation, 'other'>
type UserAssetsGroup_v0 = {
  hosts: string[]
  paths: Partial<Record<string, (string | string[])[]>>
}

const GENSHIN_NATION_TYPES = GENSHIN_NATIONS.filter((nation): nation is GenshinNationWithIcon => nation !== 'other')

const PathsValueSchema_v0 = z.union([z.string(), z.array(z.string())])
const HostsSchema_v0 = z.array(z.string())
const PathsSchema_v0 = (keys: any) => z.partialRecord(keys, z.array(PathsValueSchema_v0))
const GroupSchema_v0 = (keys: any) => z.object({ hosts: HostsSchema_v0, paths: PathsSchema_v0(keys) })

const UserAssetsSchema_v0 = z.object({
  genshin: z.object({
    game: z.object({
      icons: GroupSchema_v0(z.string()),
      banners: GroupSchema_v0(z.string()),
      backgrounds: GroupSchema_v0(z.string()),
    }),
    elements: GroupSchema_v0(z.enum(GENSHIN_ELEMENT_TYPES)),
    weapons: GroupSchema_v0(z.enum(GENSHIN_WEAPON_TYPES)),
    nations: GroupSchema_v0(z.enum(GENSHIN_NATION_TYPES)),
    characters: z.object({
      icons: GroupSchema_v0(z.enum(GENSHIN_CHARACTER_IDS)),
      banners: GroupSchema_v0(z.enum(GENSHIN_CHARACTER_IDS)),
    }),
    domains: GroupSchema_v0(z.enum(GENSHIN_DOMAIN_IDS)),
    bosses: GroupSchema_v0(z.enum(GENSHIN_BOSS_IDS)),
  }),
})

type UserAssets_v0 = z.infer<typeof UserAssetsSchema_v0>

export { UserAssetsSchema_v0, type UserAssets_v0, type UserAssetsGroup_v0 }
