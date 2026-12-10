import { z } from 'zod'
import { GENSHIN_CHARACTER_IDS, GENSHIN_DOMAIN_IDS, GENSHIN_DOMAIN_TRIAL_IDS } from '../../../data'
import {
  GenshinCharacterSchema_v0,
  GenshinDomainSchema_v0,
  GenshinTeamSchema_v0,
  refineTeam_v0,
  UserPreferencesSchema_v0,
} from '../v0'

const USER_DATA_VERSION_VN1 = 'v0.8'

const DOMAIN_ID_MIGRATIONS = {
  abjectpride: 'toap',
  anotherworld: 'soaw',
  beginnings: 'trob',
  blazingruins: 'br',
  cecilia: 'cg',
  chessgame: 'ucg',
  childhood: 'focd',
  cityofgold: 'cog',
  clearpool: 'cpmc',
  darkvalley: 'tdv',
  deceased: 'cotd',
  deeptides: 'eodt',
  denouement: 'dos',
  derelict: 'dmd',
  dragonqueller: 'btdq',
  eaglegate: 'eg',
  emptyboat: 'ebtg',
  enlightenment: 'sose',
  euthymia: 'eooe',
  fallengrace: 'rofg',
  falsemoon: 'fmi',
  flowingsand: 'cofs',
  formation: 'fe',
  forsakenrift: 'fr',
  forsakenruins: 'dofr',
  frostladen: 'fm',
  gardenpillars: 'goep',
  glacier: 'ig',
  goldenhouse: 'etgh',
  guizang: 'hpgf',
  guyun: 'dog',
  ignorance: 'soi',
  joururi: 'jw',
  lianshan: 'hplf',
  lightless: 'lc',
  lostvalley: 'tlv',
  midsummer: 'mc',
  mirages: 'aom',
  molteniron: 'mif',
  momiji: 'mdc',
  moonchild: 'mt',
  mooncourt: 'lm',
  moshiri: 'mk',
  nirvana: 'bfun',
  obsession: 'soco',
  palacepool: 'piap',
  paleglory: 'pfg',
  panjvahe: 'fop',
  purification: 'ps',
  rainbow: 'sors',
  reddesert: 'rdt',
  remembrance: 'vor',
  ridgewatch: 'rw',
  scatteredruins: 'sr',
  shakkei: 'sp',
  slumbering: 'sc',
  somalata: 'sis',
  stonestele: 'ssr',
  stormterror: 'cs',
  sunandrain: 'cosr',
  taishan: 'tm',
  templefalcon: 'totf',
  templelion: 'totl',
  templewolf: 'totw',
  tenshukaku: 'nit',
  theater: 'ft',
  thornycrown: 'tcmw',
  umbrellashade: 'utus',
  vindagnyr: 'pov',
  violetcourt: 'vc',
  watchtower: 'aw',
  waterfallwen: 'ww',
  waywardpath: 'dowp',
  zhouformula: 'hpzf',
} as const

const ONETIME_TRIAL_SUFFIX_MIGRATIONS = {
  wc: 'windycliff',
  sfrl: 'scorching',
  sh: 'hideout',
  ff: 'fortress',
  leic: 'encounter',
  tapb: 'blossoms',
  vtss: 'voyage',
  tomv: 'travels',
  ats: 'scrolls',
  cos: 'castle',
  kot: 'king',
  um: 'umigozen',
  nboa: 'ambition',
  tuf: 'fungus',
  joid: 'inverted',
  dv: 'vivarium',
  btic: 'curtain',
  fr: 'rumination',
  tsth: 'spirit',
  sotd: 'suspiration',
  eote: 'edge',
  nosr: 'nature',
  sos: 'solemnity',
  mt: 'terrae',
} as const

const NEW_TO_OLD_DOMAIN_IDS: Record<string, string> = Object.fromEntries(
  Object.entries(DOMAIN_ID_MIGRATIONS).map(([oldId, newId]) => [newId, oldId]),
)

const OLD_GENSHIN_DOMAIN_IDS = GENSHIN_DOMAIN_IDS.map((id) => NEW_TO_OLD_DOMAIN_IDS[id] ?? id)
const OLD_GENSHIN_DOMAIN_TRIAL_IDS = GENSHIN_DOMAIN_TRIAL_IDS.map((trialId) => {
  const [domainId, ...rest] = trialId.split('_')
  const oldRest = rest.map((key) => (ONETIME_TRIAL_SUFFIX_MIGRATIONS as Record<string, string>)[key] ?? key)
  return [NEW_TO_OLD_DOMAIN_IDS[domainId] ?? domainId, ...oldRest].join('_')
})

const TRIAL_ID_MIGRATIONS: Record<string, string> = Object.fromEntries(
  OLD_GENSHIN_DOMAIN_TRIAL_IDS.map((oldId, index) => [oldId, GENSHIN_DOMAIN_TRIAL_IDS[index]]),
)

const GenshinCharacterSchema_vn1 = GenshinCharacterSchema_v0.extend({
  talents: z
    .object({
      conLv: z.number().optional(),
      attackLv: z.number().optional(),
      skillLv: z.number().optional(),
      burstLv: z.number().optional(),
    })
    .optional(),
})
const GenshinCharactersSchema_vn1 = z.partialRecord(z.enum(GENSHIN_CHARACTER_IDS), GenshinCharacterSchema_vn1)

const GenshinDomainsSchema_vn1 = z.partialRecord(z.enum(OLD_GENSHIN_DOMAIN_IDS), GenshinDomainSchema_v0)
const GenshinTeamSchema_vn1 = GenshinTeamSchema_v0.extend({
  trials: z.partialRecord(z.enum(OLD_GENSHIN_DOMAIN_TRIAL_IDS), z.number()).optional(),
})
const GenshinTeamsSchema_vn1 = z.record(z.string(), GenshinTeamSchema_vn1).superRefine(refineTeam_v0)

const UserDataSchema_vn1 = z.object({
  version: z.literal(USER_DATA_VERSION_VN1),
  genshin: z
    .object({
      characters: GenshinCharactersSchema_vn1.optional(),
      domains: GenshinDomainsSchema_vn1.optional(),
      teams: GenshinTeamsSchema_vn1.optional(),
    })
    .optional(),
  preferences: UserPreferencesSchema_v0.optional(),
})

type GenshinCharacter_vn1 = z.infer<typeof GenshinCharacterSchema_vn1>
type UserData_vn1 = z.infer<typeof UserDataSchema_vn1>

export {
  DOMAIN_ID_MIGRATIONS,
  TRIAL_ID_MIGRATIONS,
  UserDataSchema_vn1,
  type GenshinCharacter_vn1,
  type UserData_vn1,
}
