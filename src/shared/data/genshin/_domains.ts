import { type GenshinNation, WEEK_DAYS_KEYS, type WeekdayName } from './_core'
import { type GenshinEnemy } from './_enemy'

interface GenshinDomain {
  id: string
  name: string
  nation: GenshinNation
  type: GenshinDomainType
  trials: GenshinDomainTrial[]
}
interface GenshinDomainTrial {
  id: string
  name: string | WeekdayName
  enemy: GenshinEnemy
}

const toWeekday = (monThu: string, tueFri: string, wedSat: string): WeekdayName => {
  return { 1: monThu, 2: tueFri, 3: wedSat, 4: monThu, 5: tueFri, 6: wedSat, 7: wedSat }
}
const toTrials = (domainId: string, baseName: string | WeekdayName, enemies: GenshinEnemy[]) => {
  const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'] as const
  const toRoman = (level: number): string => ROMAN_NUMERALS[level - 1] ?? String(level)
  const toId = (key: string) => '{id}_{key}'.replace('{id}', domainId).replace('{key}', key)
  const toName = (base: string, numeral: string) => `${base} ${numeral}`
  return enemies.map((enemy, index): GenshinDomainTrial => {
    const level = index + 1
    const numeral = toRoman(level)
    const name =
      typeof baseName === 'string'
        ? toName(baseName, numeral)
        : (Object.fromEntries(WEEK_DAYS_KEYS.map((day) => [day, toName(baseName[day], numeral)])) as WeekdayName)
    return { id: toId(String(level)), name, enemy }
  })
}

const GENSHIN_DOMAINS: GenshinDomain[] = [
  // TROUNCE
  // -------------------------------------------------------------
  {
    id: 'cs',
    name: 'Confront Stormterror',
    nation: 'mondstadt',
    type: 'trounce',
    trials: toTrials('cs', 'Storming Terror', [
      { count: 1, damageTypes: ['anemo', 'physical'] },
      { count: 1, damageTypes: ['anemo', 'physical'] },
      { count: 1, damageTypes: ['anemo', 'physical'] },
      { count: 1, damageTypes: ['anemo', 'physical'] },
      { count: 1, damageTypes: ['anemo', 'physical'] },
      { count: 1, damageTypes: ['anemo', 'physical'] },
    ]),
  },
  {
    id: 'ucg',
    name: 'Unresolved Chess Game',
    nation: 'mondstadt',
    type: 'trounce',
    trials: toTrials('ucg', 'Wager With the Mages', [
      { count: 4, damageTypes: ['pyro', 'electro', 'hydro'], resistTypes: ['pyro', 'electro', 'hydro'] },
      { count: 4, damageTypes: ['pyro', 'electro', 'hydro'], resistTypes: ['pyro', 'electro', 'hydro'] },
      { count: 4, damageTypes: ['pyro', 'electro', 'hydro'], resistTypes: ['pyro', 'electro', 'hydro'] },
      { count: 4, damageTypes: ['pyro', 'electro', 'hydro'], resistTypes: ['pyro', 'electro', 'hydro'] },
    ]),
  },
  {
    id: 'etgh',
    name: 'Enter the Golden House',
    nation: 'liyue',
    type: 'trounce',
    trials: toTrials('etgh', 'The Golden Shadow', [
      { count: 3, damageTypes: ['hydro', 'electro'], resistTypes: ['hydro', 'electro'] },
      { count: 3, damageTypes: ['hydro', 'electro'], resistTypes: ['hydro', 'electro'] },
      { count: 3, damageTypes: ['hydro', 'electro'], resistTypes: ['hydro', 'electro'] },
      { count: 3, damageTypes: ['hydro', 'electro'], resistTypes: ['hydro', 'electro'] },
    ]),
  },
  {
    id: 'btdq',
    name: 'Beneath the Dragon-Queller',
    nation: 'liyue',
    type: 'trounce',
    trials: toTrials('btdq', 'Earthshaking Dragon', [
      { count: 1, damageTypes: ['geo', 'dynamic'], resistTypes: ['geo'] },
      { count: 1, damageTypes: ['geo', 'dynamic'], resistTypes: ['geo'] },
      { count: 1, damageTypes: ['geo', 'dynamic'], resistTypes: ['geo'] },
      { count: 1, damageTypes: ['geo', 'dynamic'], resistTypes: ['geo'] },
    ]),
  },
  {
    id: 'nit',
    name: 'Narukami Island: Tenshukaku',
    nation: 'inazuma',
    type: 'trounce',
    trials: toTrials('nit', 'Duel to the Fiery Death', [
      { count: 2, damageTypes: ['cryo', 'pyro'], resistTypes: ['cryo', 'pyro'], shieldTypes: ['cryo'] },
      { count: 2, damageTypes: ['cryo', 'pyro'], resistTypes: ['cryo', 'pyro'], shieldTypes: ['cryo'] },
      { count: 2, damageTypes: ['cryo', 'pyro'], resistTypes: ['cryo', 'pyro'], shieldTypes: ['cryo'] },
      { count: 2, damageTypes: ['cryo', 'pyro'], resistTypes: ['cryo', 'pyro'], shieldTypes: ['cryo'] },
    ]),
  },
  {
    id: 'eooe',
    name: 'End of the Oneiric Euthymia',
    nation: 'inazuma',
    type: 'trounce',
    trials: toTrials('eooe', 'Guardian of Eternity', [
      { count: 1, damageTypes: ['electro'], shieldTypes: ['electro'] },
      { count: 1, damageTypes: ['electro'], shieldTypes: ['electro'] },
      { count: 1, damageTypes: ['electro'], shieldTypes: ['electro'] },
      { count: 1, damageTypes: ['electro'], shieldTypes: ['electro'] },
    ]),
  },
  {
    id: 'jw',
    name: 'Joururi Workshop',
    nation: 'sumeru',
    type: 'trounce',
    trials: toTrials('jw', 'Lucent Altar of the Everlasting', [
      { count: 2, damageTypes: ['electro', 'cryo', 'pyro', 'anemo', 'hydro'], resistTypes: ['electro'] },
      { count: 2, damageTypes: ['electro', 'cryo', 'pyro', 'anemo', 'hydro'], resistTypes: ['electro'] },
      { count: 2, damageTypes: ['electro', 'cryo', 'pyro', 'anemo', 'hydro'], resistTypes: ['electro'] },
      { count: 2, damageTypes: ['electro', 'cryo', 'pyro', 'anemo', 'hydro'], resistTypes: ['electro'] },
    ]),
  },
  {
    id: 'trob',
    name: 'The Realm of Beginnings',
    nation: 'sumeru',
    type: 'trounce',
    trials: toTrials('trob', '"They" Too Were Once Flawless', [
      { count: 3, damageTypes: ['dendro', 'physical'], resistTypes: ['dendro'] },
      { count: 3, damageTypes: ['dendro', 'physical'], resistTypes: ['dendro'] },
      { count: 3, damageTypes: ['dendro', 'physical'], resistTypes: ['dendro'] },
      { count: 3, damageTypes: ['dendro', 'physical'], resistTypes: ['dendro'] },
    ]),
  },
  {
    id: 'bfun',
    name: 'Binding Field of Universal Nirvana',
    nation: 'sumeru',
    type: 'trounce',
    trials: toTrials('bfun', 'A Deluded Thought', [
      { count: 2, damageTypes: ['pyro', 'electro', 'cryo', 'physical'] },
      { count: 2, damageTypes: ['pyro', 'electro', 'cryo', 'physical'] },
      { count: 2, damageTypes: ['pyro', 'electro', 'cryo', 'physical'] },
      { count: 2, damageTypes: ['pyro', 'electro', 'cryo', 'physical'] },
    ]),
  },
  {
    id: 'soaw',
    name: 'Shadow of Another World',
    nation: 'fontaine',
    type: 'trounce',
    trials: toTrials('soaw', 'The Titan Amidst the Stars', [
      { count: 2, damageTypes: ['hydro', 'electro'], resistTypes: ['hydro', 'electro'] },
      { count: 2, damageTypes: ['hydro', 'electro'], resistTypes: ['hydro', 'electro'] },
      { count: 2, damageTypes: ['hydro', 'electro'], resistTypes: ['hydro', 'electro'] },
      { count: 2, damageTypes: ['hydro', 'electro'], resistTypes: ['hydro', 'electro'] },
    ]),
  },
  {
    id: 'sr',
    name: 'Scattered Ruins',
    nation: 'fontaine',
    type: 'trounce',
    trials: toTrials('sr', 'Parting of Light and Shadow', [
      { count: 2, damageTypes: ['pyro'], resistTypes: ['pyro'] },
      { count: 2, damageTypes: ['pyro'], resistTypes: ['pyro'] },
      { count: 2, damageTypes: ['pyro'], resistTypes: ['pyro'] },
      { count: 2, damageTypes: ['pyro'], resistTypes: ['pyro'] },
    ]),
  },
  {
    id: 'ssr',
    name: 'Stone Stele Records',
    nation: 'natlan',
    type: 'trounce',
    trials: toTrials('ssr', 'The Deep, Transient Void', [
      { count: 1, damageTypes: ['pyro', 'physical'] },
      { count: 1, damageTypes: ['pyro', 'physical'] },
      { count: 1, damageTypes: ['pyro', 'physical'] },
      { count: 1, damageTypes: ['pyro', 'physical'] },
    ]),
  },
  {
    id: 'fmi',
    name: 'False Moon Institute',
    nation: 'nodkrai',
    type: 'trounce',
    trials: toTrials('fmi', 'Twilight of the Heretic', [
      { count: 1, damageTypes: ['cryo', 'hydro', 'electro', 'physical'] },
      { count: 1, damageTypes: ['cryo', 'hydro', 'electro', 'physical'] },
      { count: 1, damageTypes: ['cryo', 'hydro', 'electro', 'physical'] },
      { count: 1, damageTypes: ['cryo', 'hydro', 'electro', 'physical'] },
    ]),
  },
  {
    id: 'wtl',
    name: 'Wandering Tide of the Loneborn',
    nation: 'snezhnaya',
    type: 'trounce',
    trials: toTrials('wtl', 'The End of the Primordial Light', [
      { count: 1, damageTypes: ['physical'] },
      { count: 1, damageTypes: ['physical'] },
      { count: 1, damageTypes: ['physical'] },
      { count: 1, damageTypes: ['physical'] },
    ]),
  },

  // BLESSING
  // -------------------------------------------------------------
  {
    id: 'mc',
    name: 'Midsummer Courtyard',
    nation: 'mondstadt',
    type: 'blessing',
    trials: toTrials('mc', 'Fires of Purification', [
      { count: 26, damageTypes: ['cryo', 'hydro', 'physical'], resistTypes: ['cryo', 'hydro'], shieldTypes: ['cryo'] },
      { count: 12, damageTypes: ['electro'], resistTypes: ['electro'] },
      { count: 14, damageTypes: ['cryo'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
      { count: 15, damageTypes: ['hydro'], resistTypes: ['hydro'], shieldTypes: ['hydro'] },
      { count: 5, damageTypes: ['cryo'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
      { count: 7, damageTypes: ['electro'], resistTypes: ['electro'] },
    ]),
  },
  {
    id: 'vor',
    name: 'Valley of Remembrance',
    nation: 'mondstadt',
    type: 'blessing',
    trials: toTrials('vor', 'Dance of Steel', [
      { count: 23, damageTypes: ['cryo', 'physical'] },
      { count: 16, damageTypes: ['pyro', 'hydro', 'physical'], resistTypes: ['pyro'] },
      { count: 20, damageTypes: ['pyro', 'electro', 'physical'], resistTypes: ['pyro', 'electro'] },
      { count: 7, damageTypes: ['pyro', 'hydro', 'electro', 'cryo', 'physical'], resistTypes: ['pyro', 'electro'] },
      { count: 5, damageTypes: ['pyro', 'electro', 'cryo'], resistTypes: ['pyro', 'electro'] },
    ]),
  },
  {
    id: 'pov',
    name: 'Peak of Vindagnyr',
    nation: 'mondstadt',
    type: 'blessing',
    trials: toTrials('pov', 'Elegiac Rime', [
      { count: 15, damageTypes: ['cryo'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
      { count: 10, damageTypes: ['cryo', 'physical'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
      { count: 7, damageTypes: ['cryo', 'physical'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
      { count: 1, damageTypes: ['cryo', 'physical'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
    ]),
  },
  {
    id: 'tcmw',
    name: 'Thorny Crown of the Mountain Wind',
    nation: 'mondstadt',
    type: 'blessing',
    trials: toTrials('tcmw', 'Thorny Crown of the Mountain Wind', [
      { count: 3, damageTypes: ['pyro', 'hydro', 'physical'], resistTypes: ['hydro'] },
      { count: 1, damageTypes: ['geo', 'physical'], resistTypes: ['physical', 'geo'], shieldTypes: ['geo'] },
      { count: 1, damageTypes: ['dynamic', 'physical'], resistTypes: ['physical', 'dynamic'] },
      { count: 2, damageTypes: ['geo', 'dynamic'], resistTypes: ['dynamic'] },
    ]),
  },
  {
    id: 'dog',
    name: 'Domain of Guyun',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('dog', 'Spring', [
      { count: 28, damageTypes: ['hydro'], resistTypes: ['hydro'] },
      { count: 22, damageTypes: ['pyro'], resistTypes: ['pyro'] },
      { count: 20, damageTypes: ['cryo', 'pyro', 'physical'], resistTypes: ['cryo', 'pyro'], shieldTypes: ['cryo'] },
      { count: 20, damageTypes: ['hydro', 'physical'], resistTypes: ['hydro'], shieldTypes: ['hydro'] },
      { count: 1, damageTypes: ['physical'], resistTypes: ['physical'] },
      {
        count: 3,
        damageTypes: ['hydro', 'electro', 'physical'],
        resistTypes: ['physical'],
        shieldTypes: ['hydro', 'electro'],
      },
    ]),
  },
  {
    id: 'cpmc',
    name: 'Clear Pool and Mountain Cavern',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('cpmc', 'Stone Chamber', [
      { count: 12, damageTypes: ['physical'] },
      { count: 10, damageTypes: ['physical'] },
      { count: 1, damageTypes: ['physical'], resistTypes: ['physical'] },
    ]),
  },
  {
    id: 'hpzf',
    name: 'Hidden Palace of Zhou Formula',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('hpzf', 'Roaring Fire', [
      { count: 20, damageTypes: ['pyro'], resistTypes: ['pyro'] },
      { count: 6, damageTypes: ['pyro', 'physical'] },
      { count: 10, damageTypes: ['pyro', 'physical'] },
      { count: 4, damageTypes: ['pyro', 'physical', 'dendro'], resistTypes: ['dendro'], shieldTypes: ['pyro'] },
    ]),
  },
  {
    id: 'rw',
    name: 'Ridge Watch',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('rw', 'Unyielding', [
      { count: 10, damageTypes: ['pyro', 'physical'], resistTypes: ['pyro'] },
      { count: 8, damageTypes: ['pyro', 'physical'], resistTypes: ['pyro'] },
      { count: 10, damageTypes: ['pyro', 'physical'], resistTypes: ['pyro'], shieldTypes: ['geo'] },
      { count: 2, damageTypes: ['geo', 'hydro', 'electro'] },
    ]),
  },
  {
    id: 'tlv',
    name: 'The Lost Valley',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('tlv', 'Machine Nest', [
      { count: 2, damageTypes: ['physical'], resistTypes: ['physical'] },
      { count: 4, damageTypes: ['physical'], resistTypes: ['physical'] },
      { count: 5, damageTypes: ['physical'], resistTypes: ['physical'] },
      { count: 3, damageTypes: ['physical'], resistTypes: ['physical'] },
    ]),
  },
  {
    id: 'mdc',
    name: 'Momiji-Dyed Court',
    nation: 'inazuma',
    type: 'blessing',
    trials: toTrials('mdc', 'Autumn Hunt', [
      { count: 13, damageTypes: ['electro', 'pyro', 'physical'], resistTypes: ['electro'] },
      { count: 9, damageTypes: ['electro', 'physical'], resistTypes: ['electro'] },
      { count: 7, damageTypes: ['electro'], resistTypes: ['electro'], shieldTypes: ['electro'] },
      { count: 4, damageTypes: ['electro'], resistTypes: ['electro'], shieldTypes: ['electro'] },
    ]),
  },
  {
    id: 'sc',
    name: 'Slumbering Court',
    nation: 'inazuma',
    type: 'blessing',
    trials: toTrials('sc', 'Necropolis', [
      { count: 10, damageTypes: ['hydro', 'electro', 'physical'], resistTypes: ['hydro'] },
      { count: 13, damageTypes: ['hydro', 'electro', 'pyro', 'physical'], resistTypes: ['hydro'] },
      { count: 7, damageTypes: ['electro'] },
      { count: 9, damageTypes: ['electro', 'physical'] },
    ]),
  },
  {
    id: 'sose',
    name: 'Spire of Solitary Enlightenment',
    nation: 'sumeru',
    type: 'blessing',
    trials: toTrials('sose', 'Seven Senses', [
      { count: 8, damageTypes: ['dendro', 'cryo', 'physical'] },
      { count: 11, damageTypes: ['dendro', 'hydro', 'electro', 'physical'] },
      { count: 7, damageTypes: ['dendro', 'hydro', 'electro', 'cryo', 'physical'] },
      { count: 3, damageTypes: ['hydro', 'electro', 'cryo'] },
    ]),
  },
  {
    id: 'cog',
    name: 'City of Gold',
    nation: 'sumeru',
    type: 'blessing',
    trials: toTrials('cog', 'Desert Citadel', [
      {
        count: 12,
        damageTypes: ['hydro', 'pyro', 'cryo', 'electro', 'physical'],
        resistTypes: ['hydro', 'pyro', 'cryo', 'electro'],
        shieldTypes: ['cryo'],
      },
      {
        count: 12,
        damageTypes: ['pyro', 'cryo', 'electro', 'physical'],
        resistTypes: ['pyro', 'cryo'],
        shieldTypes: ['cryo'],
      },
      { count: 7, damageTypes: ['pyro', 'hydro', 'geo', 'physical'], resistTypes: ['pyro', 'hydro'] },
      { count: 8, damageTypes: ['pyro', 'hydro', 'cryo', 'geo', 'physical'], resistTypes: ['pyro', 'hydro'] },
    ]),
  },
  {
    id: 'mif',
    name: 'Molten Iron Fortress',
    nation: 'sumeru',
    type: 'blessing',
    trials: toTrials('mif', 'Forsaken Rampart', [
      { count: 12, damageTypes: ['pyro', 'hydro', 'physical'], resistTypes: ['hydro'] },
      { count: 9, damageTypes: ['pyro', 'hydro', 'anemo', 'physical'], resistTypes: ['hydro', 'anemo'] },
      { count: 7, damageTypes: ['pyro', 'hydro', 'physical'], resistTypes: ['hydro'] },
      { count: 4, damageTypes: ['pyro', 'anemo', 'hydro', 'physical'], resistTypes: ['anemo', 'hydro'] },
    ]),
  },
  {
    id: 'dos',
    name: 'Denouement of Sin',
    nation: 'fontaine',
    type: 'blessing',
    trials: toTrials('dos', 'Harmony', [
      { count: 5, damageTypes: ['electro', 'physical'] },
      { count: 6, damageTypes: ['electro', 'pyro', 'physical'] },
      { count: 6, damageTypes: ['electro', 'pyro', 'geo', 'cryo', 'physical'] },
      { count: 5, damageTypes: ['hydro', 'pyro', 'geo', 'cryo', 'physical'] },
    ]),
  },
  {
    id: 'ww',
    name: 'Waterfall Wen',
    nation: 'fontaine',
    type: 'blessing',
    trials: toTrials('ww', 'Crumbling Assembly', [
      {
        count: 15,
        damageTypes: ['hydro', 'pyro', 'electro', 'cryo', 'physical'],
        resistTypes: ['hydro', 'pyro', 'electro', 'cryo'],
        shieldTypes: ['pyro', 'cryo'],
      },
      {
        count: 15,
        damageTypes: ['hydro', 'pyro', 'electro'],
        resistTypes: ['hydro', 'pyro', 'electro'],
        shieldTypes: ['electro'],
      },
      {
        count: 6,
        damageTypes: ['pyro', 'electro', 'cryo', 'hydro', 'physical'],
        resistTypes: ['pyro', 'electro', 'cryo'],
        shieldTypes: ['cryo'],
      },
      {
        count: 6,
        damageTypes: ['pyro', 'electro', 'cryo', 'hydro', 'physical'],
        resistTypes: ['pyro', 'electro', 'cryo'],
        shieldTypes: ['pyro', 'cryo', 'electro'],
      },
    ]),
  },
  {
    id: 'ft',
    name: 'Faded Theater',
    nation: 'fontaine',
    type: 'blessing',
    trials: toTrials('ft', 'Variation', [
      {
        count: 15,
        damageTypes: ['hydro', 'cryo', 'physical'],
        resistTypes: ['hydro', 'cryo'],
        shieldTypes: ['cryo', 'geo'],
      },
      { count: 10, damageTypes: ['pyro', 'physical'], shieldTypes: ['geo'] },
      {
        count: 5,
        damageTypes: ['pyro', 'electro', 'cryo'],
        resistTypes: ['electro', 'cryo'],
        shieldTypes: ['cryo', 'geo'],
      },
      { count: 5, damageTypes: ['pyro', 'physical'], shieldTypes: ['geo'] },
    ]),
  },
  {
    id: 'sors',
    name: 'Sanctum of Rainbow Spirits',
    nation: 'natlan',
    type: 'blessing',
    trials: toTrials('sors', 'The Burning Gauntlet', [
      { count: 7, damageTypes: ['hydro', 'physical'], resistTypes: ['hydro'] },
      { count: 7, damageTypes: ['hydro', 'cryo', 'physical'] },
      { count: 6, damageTypes: ['hydro', 'cryo', 'physical'] },
      { count: 3, damageTypes: ['geo'] },
    ]),
  },
  {
    id: 'dmd',
    name: 'Derelict Masonry Dock',
    nation: 'natlan',
    type: 'blessing',
    trials: toTrials('dmd', 'Deepfire Construct', [
      { count: 6, damageTypes: ['electro'], resistTypes: ['electro'] },
      { count: 6, damageTypes: ['electro', 'physical'] },
      { count: 6, damageTypes: ['electro', 'physical'] },
      { count: 1, damageTypes: ['pyro'], resistTypes: ['pyro'] },
    ]),
  },
  {
    id: 'fm',
    name: 'Frostladen Machinery',
    nation: 'nodkrai',
    type: 'blessing',
    trials: toTrials('fm', 'Derivations from the Deep', [
      { count: 7, damageTypes: ['pyro', 'hydro', 'anemo', 'physical'] },
      { count: 7, damageTypes: ['pyro', 'hydro', 'anemo', 'physical'] },
      { count: 2, damageTypes: ['physical'] },
      { count: 1, damageTypes: ['physical'] },
    ]),
  },
  {
    id: 'mt',
    name: "Moonchild's Treasures",
    nation: 'nodkrai',
    type: 'blessing',
    trials: toTrials('mt', 'Sacred Vault', [
      { count: 7, damageTypes: ['electro', 'dendro', 'pyro', 'anemo', 'physical'] },
      { count: 7, damageTypes: ['electro', 'dendro', 'pyro', 'anemo', 'physical'] },
      { count: 7, damageTypes: ['electro', 'dendro', 'pyro', 'anemo', 'physical'] },
      { count: 6, damageTypes: ['electro'] },
    ]),
  },
  {
    id: 'ig',
    name: 'Inverted Glacier',
    nation: 'snezhnaya',
    type: 'blessing',
    trials: toTrials('ig', 'Sacred Vault', [
      { count: 4, damageTypes: ['cryo', 'physical'] },
      { count: 5, damageTypes: ['cryo', 'anemo'] },
      { count: 7, damageTypes: ['electro', 'geo', 'pyro', 'physical'] },
      { count: 4, damageTypes: ['cryo', 'pyro', 'geo'], shieldTypes: ['cryo'] },
    ]),
  },

  // FORGERY
  // -------------------------------------------------------------
  {
    id: 'cg',
    name: 'Cecilia Garden',
    nation: 'mondstadt',
    type: 'forgery',
    trials: toTrials('cg', toWeekday('City of Reflections', 'Submerged Valley', 'Ruins of Thirsting Capital'), [
      { count: 20, damageTypes: ['hydro'], resistTypes: ['hydro'] },
      { count: 23, damageTypes: ['hydro', 'physical'], resistTypes: ['hydro'] },
      { count: 22, damageTypes: ['hydro', 'physical'], resistTypes: ['hydro'], shieldTypes: ['hydro'] },
      { count: 10, damageTypes: ['hydro', 'pyro'], resistTypes: ['hydro', 'pyro'] },
    ]),
  },
  {
    id: 'hplf',
    name: 'Hidden Palace of Lianshan Formula',
    nation: 'liyue',
    type: 'forgery',
    trials: toTrials('hplf', toWeekday('Thundercloud', 'Thundering Ruins', 'Trial Grounds of Thunder'), [
      { count: 20, damageTypes: ['electro'], resistTypes: ['electro'] },
      { count: 16, damageTypes: ['electro'], resistTypes: ['electro'] },
      { count: 10, damageTypes: ['electro'], resistTypes: ['electro'] },
      { count: 8, damageTypes: ['electro'], resistTypes: ['electro'] },
    ]),
  },
  {
    id: 'cofs',
    name: 'Court of Flowing Sand',
    nation: 'inazuma',
    type: 'forgery',
    trials: toTrials('cofs', toWeekday('Sunken Sands', 'Altar of Sands', 'Sand Burial'), [
      { count: 18, damageTypes: ['hydro', 'pyro'], resistTypes: ['hydro', 'pyro'] },
      { count: 10, damageTypes: ['hydro', 'pyro'], resistTypes: ['hydro', 'pyro'] },
      { count: 8, damageTypes: ['hydro', 'pyro'], resistTypes: ['hydro', 'pyro'], shieldTypes: ['hydro', 'pyro'] },
      { count: 12, damageTypes: ['electro', 'physical'], resistTypes: ['electro'] },
    ]),
  },
  {
    id: 'toap',
    name: 'Tower of Abject Pride',
    nation: 'sumeru',
    type: 'forgery',
    trials: toTrials('toap', toWeekday('Tainted Clouds', 'Obsession', 'Leading Karma'), [
      { count: 12, damageTypes: ['dendro', 'hydro', 'electro', 'physical'] },
      { count: 16, damageTypes: ['dendro', 'cryo', 'electro', 'physical'] },
      { count: 10, damageTypes: ['dendro', 'hydro', 'cryo', 'electro', 'physical'], resistTypes: ['dendro'] },
      { count: 9, damageTypes: ['dendro', 'hydro', 'physical'], resistTypes: ['dendro'] },
    ]),
  },
  {
    id: 'eodt',
    name: 'Echoes of the Deep Tides',
    nation: 'fontaine',
    type: 'forgery',
    trials: toTrials('eodt', toWeekday('Robotic Ruse', 'Artisanship', 'Curious Contraptions'), [
      { count: 6, damageTypes: ['electro', 'hydro', 'physical'] },
      { count: 7, damageTypes: ['hydro', 'pyro', 'physical'] },
      { count: 5, damageTypes: ['pyro', 'electro', 'physical'], resistTypes: ['pyro', 'electro'] },
      { count: 5, damageTypes: ['hydro', 'pyro', 'electro', 'physical'], resistTypes: ['pyro'] },
    ]),
  },
  {
    id: 'aw',
    name: 'Ancient Watchtower',
    nation: 'natlan',
    type: 'forgery',
    trials: toTrials('aw', toWeekday('Scrying Shadows', 'Attentive Observation', 'Estimation'), [
      { count: 7, damageTypes: ['dendro'], resistTypes: ['dendro'] },
      { count: 7, damageTypes: ['dendro', 'physical'] },
      { count: 6, damageTypes: ['dendro', 'physical'], resistTypes: ['dendro'] },
      { count: 1, damageTypes: ['pyro'] },
    ]),
  },
  {
    id: 'lm',
    name: 'Lost Mooncourt',
    nation: 'nodkrai',
    type: 'forgery',
    trials: toTrials('lm', toWeekday('Radiant Splendor', 'Prayers Sung', 'Lunar Oblation'), [
      { count: 7, damageTypes: ['cryo', 'hydro', 'electro', 'physical'] },
      { count: 7, damageTypes: ['cryo', 'hydro', 'electro', 'physical'] },
      { count: 7, damageTypes: ['cryo', 'hydro', 'electro', 'physical'] },
      { count: 2, damageTypes: ['electro'] },
    ]),
  },
  {
    id: 'soco',
    name: 'Scars of Cursed Obsession',
    nation: 'snezhnaya',
    type: 'forgery',
    trials: toTrials('soco', toWeekday('Cast Iron', 'Chain Track', 'Severed Steel'), [
      { count: 5, damageTypes: ['dendro', 'anemo', 'geo', 'physical'] },
      { count: 5, damageTypes: ['dendro', 'anemo', 'cryo', 'physical'] },
      { count: 4, damageTypes: ['dendro', 'anemo', 'hydro', 'cryo', 'physical'] },
      { count: 2, damageTypes: ['cryo', 'pyro'] },
    ]),
  },

  // MASTERY
  // -------------------------------------------------------------
  {
    id: 'fr',
    name: 'Forsaken Rift',
    nation: 'mondstadt',
    type: 'mastery',
    trials: toTrials('fr', toWeekday('Frosted Altar', 'Frozen Abyss', 'Realm of Slumber'), [
      { count: 18, damageTypes: ['cryo'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
      { count: 20, damageTypes: ['cryo', 'physical'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
      { count: 8, damageTypes: ['cryo'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
      { count: 8, damageTypes: ['cryo'], resistTypes: ['cryo'], shieldTypes: ['cryo'] },
    ]),
  },
  {
    id: 'tm',
    name: 'Taishan Mansion',
    nation: 'liyue',
    type: 'mastery',
    trials: toTrials('tm', toWeekday('Altar of Flames', 'Heart of the Flames', 'Circle of Embers'), [
      { count: 20, damageTypes: ['pyro'], resistTypes: ['pyro'] },
      { count: 12, damageTypes: ['pyro'], resistTypes: ['pyro'] },
      { count: 8, damageTypes: ['pyro'], resistTypes: ['pyro'] },
      { count: 4, damageTypes: ['pyro', 'physical'], resistTypes: ['pyro'] },
    ]),
  },
  {
    id: 'vc',
    name: 'Violet Court',
    nation: 'inazuma',
    type: 'mastery',
    trials: toTrials('vc', toWeekday('Reign of Violet', 'Thundering Valley', 'Vine-Infested Ruins'), [
      { count: 10, damageTypes: ['electro', 'physical'] },
      { count: 8, damageTypes: ['pyro', 'electro', 'physical'] },
      { count: 10, damageTypes: ['pyro', 'electro', 'physical'] },
      { count: 8, damageTypes: ['cryo', 'pyro', 'electro', 'physical'] },
    ]),
  },
  {
    id: 'soi',
    name: 'Steeple of Ignorance',
    nation: 'sumeru',
    type: 'mastery',
    trials: toTrials('soi', toWeekday('Full Moon', 'Witticism', 'Basket of Discipline'), [
      { count: 2, damageTypes: ['physical', 'dynamic'], resistTypes: ['physical'] },
      { count: 3, damageTypes: ['physical', 'dynamic'], resistTypes: ['physical'] },
      { count: 2, damageTypes: ['physical', 'dynamic'], resistTypes: ['physical'] },
      { count: 2, damageTypes: ['physical', 'dynamic'], resistTypes: ['physical'] },
    ]),
  },
  {
    id: 'pfg',
    name: 'Pale Forgotten Glory',
    nation: 'fontaine',
    type: 'mastery',
    trials: toTrials('pfg', toWeekday('Rhyming Rhythm', 'Admonishing Engraving', 'Chiming Recitation'), [
      { count: 3, damageTypes: ['physical'], shieldTypes: ['geo'] },
      { count: 4, damageTypes: ['physical'], shieldTypes: ['dendro'] },
      { count: 2, damageTypes: ['physical'], shieldTypes: ['geo'] },
      { count: 2, damageTypes: ['physical'], shieldTypes: ['dendro'] },
    ]),
  },
  {
    id: 'br',
    name: 'Blazing Ruins',
    nation: 'natlan',
    type: 'mastery',
    trials: toTrials('br', toWeekday('Sublime Turning', 'Myriad Illusions', 'Return'), [
      { count: 7, damageTypes: ['geo'], resistTypes: ['geo'] },
      { count: 7, damageTypes: ['geo', 'physical'] },
      { count: 6, damageTypes: ['geo', 'physical'], resistTypes: ['geo'] },
      { count: 2, damageTypes: ['pyro'], resistTypes: ['pyro'] },
    ]),
  },
  {
    id: 'lc',
    name: 'Lightless Capital',
    nation: 'nodkrai',
    type: 'mastery',
    trials: toTrials('lc', toWeekday('Fallen City', 'Shadowed Legacy', 'Overturned Roost'), [
      { count: 7, damageTypes: ['cryo', 'electro', 'physical'] },
      { count: 7, damageTypes: ['cryo', 'electro', 'physical'] },
      { count: 7, damageTypes: ['cryo', 'electro', 'physical'] },
      { count: 3, damageTypes: ['pyro', 'cryo'] },
    ]),
  },
  {
    id: 'rofg',
    name: 'Relics of the Fallen Grace',
    nation: 'snezhnaya',
    type: 'mastery',
    trials: toTrials('rofg', toWeekday('Contemplation', 'Hermitage', 'Shared Vision'), [
      { count: 6, damageTypes: ['dendro', 'anemo', 'geo', 'physical'] },
      { count: 5, damageTypes: ['anemo'] },
      { count: 9, damageTypes: ['geo'] },
      { count: 6, damageTypes: ['geo', 'physical'] },
    ]),
  },

  // ONETIME
  // -------------------------------------------------------------
  {
    id: 'totf',
    name: 'Temple of the Falcon',
    nation: 'mondstadt',
    type: 'onetime',
    trials: [
      {
        id: 'totf_wc',
        name: 'Windy Cliff',
        enemy: {
          count: 11,
          damageTypes: ['cryo', 'hydro', 'electro', 'pyro', 'physical'],
          resistTypes: ['cryo', 'hydro', 'electro'],
          shieldTypes: ['cryo'],
        },
      },
    ],
  },
  {
    id: 'totw',
    name: 'Temple of the Wolf',
    nation: 'mondstadt',
    type: 'onetime',
    trials: [
      {
        id: 'totw_sfrl',
        name: 'Scorching Fire and Raging Lightning',
        enemy: {
          count: 29,
          damageTypes: ['pyro', 'cryo', 'electro', 'physical'],
          resistTypes: ['pyro', 'cryo', 'electro'],
          shieldTypes: ['cryo', 'pyro'],
        },
      },
    ],
  },
  {
    id: 'totl',
    name: 'Temple of the Lion',
    nation: 'mondstadt',
    type: 'onetime',
    trials: [
      {
        id: 'totl_sh',
        name: 'Secret Hideout',
        enemy: {
          count: 27,
          damageTypes: ['cryo', 'hydro'],
          resistTypes: ['cryo', 'hydro'],
          shieldTypes: ['cryo', 'hydro'],
        },
      },
    ],
  },
  {
    id: 'eg',
    name: "Eagle's Gate",
    nation: 'mondstadt',
    type: 'onetime',
    trials: [
      {
        id: 'eg_ff',
        name: 'Fallen Fortress',
        enemy: { count: 5, damageTypes: ['pyro', 'electro', 'physical'] },
      },
    ],
  },
  {
    id: 'dofr',
    name: 'Domain of Forsaken Ruins',
    nation: 'liyue',
    type: 'onetime',
    trials: [
      {
        id: 'dofr_leic',
        name: 'Lucky Encounter in the Clouds',
        enemy: {
          count: 3,
          damageTypes: ['geo', 'pyro', 'physical'],
          resistTypes: ['geo', 'pyro'],
          shieldTypes: ['geo', 'pyro'],
        },
      },
    ],
  },
  {
    id: 'dowp',
    name: 'Domain of the Wayward Path',
    nation: 'liyue',
    type: 'onetime',
    trials: [
      {
        id: 'dowp_tapb',
        name: 'Tarry Among the Peach Blossoms',
        enemy: {
          count: 16,
          damageTypes: ['pyro', 'cryo', 'electro', 'geo', 'anemo', 'physical'],
          resistTypes: ['geo'],
          shieldTypes: ['geo'],
        },
      },
    ],
  },
  {
    id: 'hpgf',
    name: 'Hidden Palace of Guizang Formula',
    nation: 'liyue',
    type: 'onetime',
    trials: [
      {
        id: 'hpgf_vtss',
        name: 'Voyage to the Sanguine Sky',
        enemy: { count: 3, damageTypes: ['physical'], resistTypes: ['physical'] },
      },
      {
        id: 'hpgf_tomv',
        name: 'Travels of the Moonlit Venturer',
        enemy: { count: 24, damageTypes: ['pyro', 'hydro', 'cryo', 'electro'], resistTypes: ['pyro'] },
      },
    ],
  },
  {
    id: 'ebtg',
    name: 'Empty Boat of a Thousand Gates',
    nation: 'inazuma',
    type: 'onetime',
    trials: [
      {
        id: 'ebtg_ats',
        name: 'A Thousand Scrolls',
        enemy: { count: 2, damageTypes: ['electro', 'pyro', 'physical'] },
      },
    ],
  },
  {
    id: 'sp',
    name: 'Shakkei Pavilion',
    nation: 'inazuma',
    type: 'onetime',
    trials: [
      {
        id: 'sp_cos',
        name: 'Castle of Scrolls',
        enemy: { count: 6, damageTypes: ['pyro', 'hydro', 'physical'], resistTypes: ['pyro', 'hydro'] },
      },
    ],
  },
  {
    id: 'fe',
    name: 'Formation Estate',
    nation: 'inazuma',
    type: 'onetime',
    trials: [
      {
        id: 'fe_kot',
        name: 'King of Thieves',
        enemy: { count: 10, damageTypes: ['electro', 'pyro', 'hydro', 'physical'] },
      },
    ],
  },
  {
    id: 'piap',
    name: 'Palace in a Pool',
    nation: 'inazuma',
    type: 'onetime',
    trials: [
      {
        id: 'piap_um',
        name: "Umigozen's Mansion",
        enemy: { count: 8, damageTypes: ['pyro', 'hydro', 'cryo', 'physical'], resistTypes: ['hydro'] },
      },
    ],
  },
  {
    id: 'mk',
    name: 'Moshiri Kara',
    nation: 'inazuma',
    type: 'onetime',
    trials: [
      {
        id: 'mk_nboa',
        name: 'Nest-Bed of Ambition',
        enemy: { count: 22, damageTypes: ['electro', 'geo', 'pyro', 'physical'] },
      },
    ],
  },
  {
    id: 'utus',
    name: "Under the Umbrella's Shade",
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'utus_tuf',
        name: 'The Universal Fungus',
        enemy: { count: 23, damageTypes: ['hydro', 'dendro', 'cryo', 'electro', 'anemo', 'physical'] },
      },
    ],
  },
  {
    id: 'focd',
    name: 'Fragment of Childhood Dreams',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'focd_joid',
        name: 'The Jungle of Inverted Dreams',
        enemy: {
          count: 17,
          damageTypes: ['cryo', 'electro', 'anemo', 'dendro', 'dynamic', 'physical'],
          resistTypes: ['physical'],
        },
      },
    ],
  },
  {
    id: 'goep',
    name: 'Garden of Endless Pillars',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'goep_dv',
        name: 'Desert Vivarium',
        enemy: { count: 14, damageTypes: ['dendro', 'cryo', 'hydro', 'electro', 'physical'] },
      },
    ],
  },
  {
    id: 'aom',
    name: 'Altar of Mirages',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'aom_btic',
        name: 'Behind the Illusory Curtain',
        enemy: { count: 18, damageTypes: ['dendro', 'cryo', 'hydro', 'geo', 'anemo', 'electro', 'physical'] },
      },
    ],
  },
  {
    id: 'fop',
    name: 'Fane of Panjvahe',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'fop_fr',
        name: 'Fading Rumination',
        enemy: { count: 12, damageTypes: ['dendro', 'hydro', 'electro', 'anemo', 'physical'] },
      },
    ],
  },
  {
    id: 'tdv',
    name: 'The Dark Valley',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'tdv_tsth',
        name: "The Spirit Tree's Hall",
        enemy: { count: 20, damageTypes: ['cryo', 'electro', 'hydro', 'physical'] },
      },
    ],
  },
  {
    id: 'cotd',
    name: 'City of the Deceased',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'cotd_sotd',
        name: 'Suspiration of the Deceased',
        enemy: {
          count: 43,
          damageTypes: ['electro', 'hydro', 'pyro', 'dendro', 'geo', 'physical'],
          resistTypes: ['electro', 'hydro', 'pyro'],
        },
      },
    ],
  },
  {
    id: 'rdt',
    name: 'Red Desert Threshold',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'rdt_eote',
        name: 'Edge of the End',
        enemy: {
          count: 6,
          damageTypes: ['pyro', 'dendro', 'geo', 'electro', 'physical'],
          resistTypes: ['geo', 'electro'],
          shieldTypes: ['geo', 'electro'],
        },
      },
    ],
  },
  {
    id: 'cosr',
    name: 'The Coordinates of Sun and Rain',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'cosr_nosr',
        name: 'The Nature of Sun and Rain',
        enemy: { count: 10, damageTypes: ['hydro', 'cryo', 'electro', 'physical'], resistTypes: ['hydro'] },
      },
    ],
  },
  {
    id: 'ps',
    name: 'Purification Spring',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'ps_sos',
        name: 'Sanctuary of Solemnity',
        enemy: { count: 2, damageTypes: ['dendro', 'hydro'] },
      },
    ],
  },
  {
    id: 'sis',
    name: 'Somalata Inland Sea',
    nation: 'sumeru',
    type: 'onetime',
    trials: [
      {
        id: 'sis_mt',
        name: 'Mare Terrae',
        enemy: { count: 8, damageTypes: ['electro', 'dendro', 'geo', 'anemo', 'hydro', 'physical'] },
      },
    ],
  },
] as const

const GENSHIN_DOMAIN_TYPES = ['trounce', 'blessing', 'forgery', 'mastery', 'onetime'] as const
const GENSHIN_DOMAIN_IDS = [...new Set(GENSHIN_DOMAINS.map(({ id }) => id))] as const
const GENSHIN_DOMAIN_TRIALS = [...GENSHIN_DOMAINS.flatMap(({ trials }) => trials)] as const
const GENSHIN_DOMAIN_TRIAL_IDS = [...new Set(GENSHIN_DOMAIN_TRIALS.map(({ id }) => id))] as const
const GENSHIN_DOMAIN_BY_TRIAL = {
  ...Object.fromEntries(GENSHIN_DOMAINS.flatMap((domain) => domain.trials.map(({ id }) => [id, domain] as const))),
} as const

type GenshinDomainType = (typeof GENSHIN_DOMAIN_TYPES)[number]
type GenshinDomainId = (typeof GENSHIN_DOMAIN_IDS)[number]

export {
  GENSHIN_DOMAIN_BY_TRIAL,
  GENSHIN_DOMAIN_IDS,
  GENSHIN_DOMAIN_TRIAL_IDS,
  GENSHIN_DOMAIN_TRIALS,
  GENSHIN_DOMAIN_TYPES,
  GENSHIN_DOMAINS,
  type GenshinDomain,
  type GenshinDomainId,
  type GenshinDomainTrial,
  type GenshinDomainType,
}
