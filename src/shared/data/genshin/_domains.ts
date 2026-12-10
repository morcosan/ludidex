import {
  DOMAIN_TYPES,
  getTrialName,
  getTrialNames,
  toTrials,
  toWeekday,
  type DomainType,
  type GenshinDomain,
  type GenshinDomainTrial,
} from './_domain-utils'

const GENSHIN_DOMAINS: GenshinDomain[] = [
  // TROUNCE
  // -------------------------------------------------------------
  {
    id: 'cs',
    name: 'Confront Stormterror',
    nation: 'mondstadt',
    type: 'trounce',
    trials: toTrials('cs', 'Storming Terror', [
      { count: 1, dmgTypes: ['anemo', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['anemo', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['anemo', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['anemo', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['anemo', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['anemo', 'physical'], resTypes: [] },
    ]),
  },
  {
    id: 'ucg',
    name: 'Unresolved Chess Game',
    nation: 'mondstadt',
    type: 'trounce',
    trials: toTrials('ucg', 'Wager With the Mages', [
      { count: 4, dmgTypes: ['pyro', 'electro', 'hydro'], resTypes: ['pyro', 'electro', 'hydro'] },
      { count: 4, dmgTypes: ['pyro', 'electro', 'hydro'], resTypes: ['pyro', 'electro', 'hydro'] },
      { count: 4, dmgTypes: ['pyro', 'electro', 'hydro'], resTypes: ['pyro', 'electro', 'hydro'] },
      { count: 4, dmgTypes: ['pyro', 'electro', 'hydro'], resTypes: ['pyro', 'electro', 'hydro'] },
    ]),
  },
  {
    id: 'etgh',
    name: 'Enter the Golden House',
    nation: 'liyue',
    type: 'trounce',
    trials: toTrials('etgh', 'The Golden Shadow', [
      { count: 3, dmgTypes: ['hydro', 'electro'], resTypes: ['hydro', 'electro'] },
      { count: 3, dmgTypes: ['hydro', 'electro'], resTypes: ['hydro', 'electro'] },
      { count: 3, dmgTypes: ['hydro', 'electro'], resTypes: ['hydro', 'electro'] },
      { count: 3, dmgTypes: ['hydro', 'electro'], resTypes: ['hydro', 'electro'] },
    ]),
  },
  {
    id: 'btdq',
    name: 'Beneath the Dragon-Queller',
    nation: 'liyue',
    type: 'trounce',
    trials: toTrials('btdq', 'Earthshaking Dragon', [
      { count: 1, dmgTypes: ['geo', 'dynamic'], resTypes: ['geo'] },
      { count: 1, dmgTypes: ['geo', 'dynamic'], resTypes: ['geo'] },
      { count: 1, dmgTypes: ['geo', 'dynamic'], resTypes: ['geo'] },
      { count: 1, dmgTypes: ['geo', 'dynamic'], resTypes: ['geo'] },
    ]),
  },
  {
    id: 'nit',
    name: 'Narukami Island: Tenshukaku',
    nation: 'inazuma',
    type: 'trounce',
    trials: toTrials('nit', 'Duel to the Fiery Death', [
      { count: 2, dmgTypes: ['cryo', 'pyro'], resTypes: ['cryo', 'pyro'] },
      { count: 2, dmgTypes: ['cryo', 'pyro'], resTypes: ['cryo', 'pyro'] },
      { count: 2, dmgTypes: ['cryo', 'pyro'], resTypes: ['cryo', 'pyro'] },
      { count: 2, dmgTypes: ['cryo', 'pyro'], resTypes: ['cryo', 'pyro'] },
    ]),
  },
  {
    id: 'eooe',
    name: 'End of the Oneiric Euthymia',
    nation: 'inazuma',
    type: 'trounce',
    trials: toTrials('eooe', 'Guardian of Eternity', [
      { count: 1, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 1, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 1, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 1, dmgTypes: ['electro'], resTypes: ['electro'] },
    ]),
  },
  {
    id: 'jw',
    name: 'Joururi Workshop',
    nation: 'sumeru',
    type: 'trounce',
    trials: toTrials('jw', 'Lucent Altar of the Everlasting', [
      { count: 2, dmgTypes: ['electro', 'cryo', 'pyro', 'anemo', 'hydro'], resTypes: ['electro'] },
      { count: 2, dmgTypes: ['electro', 'cryo', 'pyro', 'anemo', 'hydro'], resTypes: ['electro'] },
      { count: 2, dmgTypes: ['electro', 'cryo', 'pyro', 'anemo', 'hydro'], resTypes: ['electro'] },
      { count: 2, dmgTypes: ['electro', 'cryo', 'pyro', 'anemo', 'hydro'], resTypes: ['electro'] },
    ]),
  },
  {
    id: 'trob',
    name: 'The Realm of Beginnings',
    nation: 'sumeru',
    type: 'trounce',
    trials: toTrials('trob', '"They" Too Were Once Flawless', [
      { count: 3, dmgTypes: ['dendro', 'physical'], resTypes: ['dendro'] },
      { count: 3, dmgTypes: ['dendro', 'physical'], resTypes: ['dendro'] },
      { count: 3, dmgTypes: ['dendro', 'physical'], resTypes: ['dendro'] },
      { count: 3, dmgTypes: ['dendro', 'physical'], resTypes: ['dendro'] },
    ]),
  },
  {
    id: 'bfun',
    name: 'Binding Field of Universal Nirvana',
    nation: 'sumeru',
    type: 'trounce',
    trials: toTrials('bfun', 'A Deluded Thought', [
      { count: 2, dmgTypes: ['pyro', 'electro', 'cryo', 'physical'], resTypes: [] },
      { count: 2, dmgTypes: ['pyro', 'electro', 'cryo', 'physical'], resTypes: [] },
      { count: 2, dmgTypes: ['pyro', 'electro', 'cryo', 'physical'], resTypes: [] },
      { count: 2, dmgTypes: ['pyro', 'electro', 'cryo', 'physical'], resTypes: [] },
    ]),
  },
  {
    id: 'soaw',
    name: 'Shadow of Another World',
    nation: 'fontaine',
    type: 'trounce',
    trials: toTrials('soaw', 'The Titan Amidst the Stars', [
      { count: 2, dmgTypes: ['hydro', 'electro'], resTypes: ['hydro', 'electro'] },
      { count: 2, dmgTypes: ['hydro', 'electro'], resTypes: ['hydro', 'electro'] },
      { count: 2, dmgTypes: ['hydro', 'electro'], resTypes: ['hydro', 'electro'] },
      { count: 2, dmgTypes: ['hydro', 'electro'], resTypes: ['hydro', 'electro'] },
    ]),
  },
  {
    id: 'sr',
    name: 'Scattered Ruins',
    nation: 'fontaine',
    type: 'trounce',
    trials: toTrials('sr', 'Parting of Light and Shadow', [
      { count: 2, dmgTypes: ['pyro'], resTypes: ['pyro'] },
      { count: 2, dmgTypes: ['pyro'], resTypes: ['pyro'] },
      { count: 2, dmgTypes: ['pyro'], resTypes: ['pyro'] },
      { count: 2, dmgTypes: ['pyro'], resTypes: ['pyro'] },
    ]),
  },
  {
    id: 'ssr',
    name: 'Stone Stele Records',
    nation: 'natlan',
    type: 'trounce',
    trials: toTrials('ssr', 'The Deep, Transient Void', [
      { count: 1, dmgTypes: ['pyro', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['pyro', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['pyro', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['pyro', 'physical'], resTypes: [] },
    ]),
  },
  {
    id: 'fmi',
    name: 'False Moon Institute',
    nation: 'nodkrai',
    type: 'trounce',
    trials: toTrials('fmi', 'Twilight of the Heretic', [
      { count: 1, dmgTypes: ['cryo', 'hydro', 'electro', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['cryo', 'hydro', 'electro', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['cryo', 'hydro', 'electro', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['cryo', 'hydro', 'electro', 'physical'], resTypes: [] },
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
      { count: 26, dmgTypes: ['cryo', 'hydro', 'physical'], resTypes: ['cryo', 'hydro'] },
      { count: 12, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 14, dmgTypes: ['cryo'], resTypes: ['cryo'] },
      { count: 15, dmgTypes: ['hydro'], resTypes: ['hydro'] },
      { count: 5, dmgTypes: ['cryo'], resTypes: ['cryo'] },
      { count: 7, dmgTypes: ['electro'], resTypes: ['electro'] },
    ]),
  },
  {
    id: 'vor',
    name: 'Valley of Remembrance',
    nation: 'mondstadt',
    type: 'blessing',
    trials: toTrials('vor', 'Dance of Steel', [
      { count: 23, dmgTypes: ['cryo', 'physical'], resTypes: [] },
      { count: 16, dmgTypes: ['pyro', 'hydro', 'physical'], resTypes: ['pyro'] },
      { count: 20, dmgTypes: ['pyro', 'electro', 'physical'], resTypes: ['pyro', 'electro'] },
      { count: 7, dmgTypes: ['pyro', 'hydro', 'electro', 'cryo', 'physical'], resTypes: ['pyro', 'electro'] },
      { count: 5, dmgTypes: ['pyro', 'electro', 'cryo'], resTypes: ['pyro', 'electro'] },
    ]),
  },
  {
    id: 'pov',
    name: 'Peak of Vindagnyr',
    nation: 'mondstadt',
    type: 'blessing',
    trials: toTrials('pov', 'Elegiac Rime', [
      { count: 15, dmgTypes: ['cryo'], resTypes: ['cryo'] },
      { count: 10, dmgTypes: ['cryo', 'physical'], resTypes: ['cryo'] },
      { count: 7, dmgTypes: ['cryo', 'physical'], resTypes: ['cryo'] },
      { count: 1, dmgTypes: ['cryo', 'physical'], resTypes: ['cryo'] },
    ]),
  },
  {
    id: 'tcmw',
    name: 'Thorny Crown of the Mountain Wind',
    nation: 'mondstadt',
    type: 'blessing',
    trials: toTrials('tcmw', 'Thorny Crown of the Mountain Wind', [
      { count: 3, dmgTypes: ['pyro', 'hydro', 'physical'], resTypes: ['hydro'] },
      { count: 1, dmgTypes: ['geo', 'physical'], resTypes: ['physical', 'geo'] },
      { count: 1, dmgTypes: ['dynamic', 'physical'], resTypes: ['physical', 'dynamic'] },
      { count: 2, dmgTypes: ['geo', 'dynamic'], resTypes: ['dynamic'] },
    ]),
  },
  {
    id: 'dog',
    name: 'Domain of Guyun',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('dog', 'Spring', [
      { count: 28, dmgTypes: ['hydro'], resTypes: ['hydro'] },
      { count: 22, dmgTypes: ['pyro'], resTypes: ['pyro'] },
      { count: 20, dmgTypes: ['cryo', 'pyro', 'physical'], resTypes: ['cryo', 'pyro'] },
      { count: 20, dmgTypes: ['hydro', 'physical'], resTypes: ['hydro'] },
      { count: 1, dmgTypes: ['physical'], resTypes: ['physical'] },
      { count: 3, dmgTypes: ['hydro', 'electro', 'physical'], resTypes: ['hydro', 'electro', 'physical'] },
    ]),
  },
  {
    id: 'cpmc',
    name: 'Clear Pool and Mountain Cavern',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('cpmc', 'Stone Chamber', [
      { count: 12, dmgTypes: ['physical'], resTypes: [] },
      { count: 10, dmgTypes: ['physical'], resTypes: [] },
      { count: 1, dmgTypes: ['physical'], resTypes: ['physical'] },
    ]),
  },
  {
    id: 'hpzf',
    name: 'Hidden Palace of Zhou Formula',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('hpzf', 'Roaring Fire', [
      { count: 20, dmgTypes: ['pyro'], resTypes: ['pyro'] },
      { count: 6, dmgTypes: ['pyro', 'physical'], resTypes: [] },
      { count: 10, dmgTypes: ['pyro', 'physical'], resTypes: [] },
      { count: 4, dmgTypes: ['pyro', 'physical', 'dendro'], resTypes: ['pyro'] },
    ]),
  },
  {
    id: 'rw',
    name: 'Ridge Watch',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('rw', 'Unyielding', [
      { count: 10, dmgTypes: ['pyro', 'physical'], resTypes: ['pyro'] },
      { count: 8, dmgTypes: ['pyro', 'physical'], resTypes: ['pyro'] },
      { count: 10, dmgTypes: ['pyro', 'physical'], resTypes: ['pyro'] },
      { count: 2, dmgTypes: ['geo', 'hydro', 'electro'], resTypes: [] },
    ]),
  },
  {
    id: 'tlv',
    name: 'The Lost Valley',
    nation: 'liyue',
    type: 'blessing',
    trials: toTrials('tlv', 'Machine Nest', [
      { count: 2, dmgTypes: ['physical'], resTypes: ['physical'] },
      { count: 4, dmgTypes: ['physical'], resTypes: ['physical'] },
      { count: 5, dmgTypes: ['physical'], resTypes: ['physical'] },
      { count: 3, dmgTypes: ['physical'], resTypes: ['physical'] },
    ]),
  },
  {
    id: 'mdc',
    name: 'Momiji-Dyed Court',
    nation: 'inazuma',
    type: 'blessing',
    trials: toTrials('mdc', 'Autumn Hunt', [
      { count: 13, dmgTypes: ['electro', 'pyro', 'physical'], resTypes: ['electro'] },
      { count: 9, dmgTypes: ['electro', 'physical'], resTypes: ['electro'] },
      { count: 7, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 4, dmgTypes: ['electro'], resTypes: ['electro'] },
    ]),
  },
  {
    id: 'sc',
    name: 'Slumbering Court',
    nation: 'inazuma',
    type: 'blessing',
    trials: toTrials('sc', 'Necropolis', [
      { count: 10, dmgTypes: ['hydro', 'electro', 'physical'], resTypes: ['hydro'] },
      { count: 13, dmgTypes: ['hydro', 'electro', 'pyro', 'physical'], resTypes: ['hydro'] },
      { count: 7, dmgTypes: ['electro'], resTypes: [] },
      { count: 9, dmgTypes: ['electro', 'physical'], resTypes: [] },
    ]),
  },
  {
    id: 'sose',
    name: 'Spire of Solitary Enlightenment',
    nation: 'sumeru',
    type: 'blessing',
    trials: toTrials('sose', 'Seven Senses', [
      { count: 8, dmgTypes: ['dendro', 'cryo', 'physical'], resTypes: [] },
      { count: 11, dmgTypes: ['dendro', 'hydro', 'electro', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['dendro', 'hydro', 'electro', 'cryo', 'physical'], resTypes: [] },
      { count: 3, dmgTypes: ['hydro', 'electro', 'cryo'], resTypes: [] },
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
        dmgTypes: ['hydro', 'pyro', 'cryo', 'electro', 'physical'],
        resTypes: ['hydro', 'pyro', 'cryo', 'electro'],
      },
      { count: 12, dmgTypes: ['pyro', 'cryo', 'electro', 'physical'], resTypes: ['pyro', 'cryo'] },
      { count: 7, dmgTypes: ['pyro', 'hydro', 'geo', 'physical'], resTypes: ['pyro', 'hydro'] },
      { count: 8, dmgTypes: ['pyro', 'hydro', 'cryo', 'geo', 'physical'], resTypes: ['pyro', 'hydro'] },
    ]),
  },
  {
    id: 'mif',
    name: 'Molten Iron Fortress',
    nation: 'sumeru',
    type: 'blessing',
    trials: toTrials('mif', 'Forsaken Rampart', [
      { count: 12, dmgTypes: ['pyro', 'hydro', 'physical'], resTypes: ['hydro'] },
      { count: 9, dmgTypes: ['pyro', 'hydro', 'anemo', 'physical'], resTypes: ['hydro', 'anemo'] },
      { count: 7, dmgTypes: ['pyro', 'hydro', 'physical'], resTypes: ['hydro'] },
      { count: 4, dmgTypes: ['pyro', 'anemo', 'hydro', 'physical'], resTypes: ['anemo', 'hydro'] },
    ]),
  },
  {
    id: 'dos',
    name: 'Denouement of Sin',
    nation: 'fontaine',
    type: 'blessing',
    trials: toTrials('dos', 'Harmony', [
      { count: 5, dmgTypes: ['electro', 'physical'], resTypes: [] },
      { count: 6, dmgTypes: ['electro', 'pyro', 'physical'], resTypes: [] },
      { count: 6, dmgTypes: ['electro', 'pyro', 'geo', 'cryo', 'physical'], resTypes: [] },
      { count: 5, dmgTypes: ['hydro', 'pyro', 'geo', 'cryo', 'physical'], resTypes: [] },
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
        dmgTypes: ['hydro', 'pyro', 'electro', 'cryo', 'physical'],
        resTypes: ['hydro', 'pyro', 'electro', 'cryo'],
      },
      { count: 15, dmgTypes: ['hydro', 'pyro', 'electro'], resTypes: ['hydro', 'pyro', 'electro'] },
      { count: 6, dmgTypes: ['pyro', 'electro', 'cryo', 'hydro', 'physical'], resTypes: ['pyro', 'electro', 'cryo'] },
      { count: 6, dmgTypes: ['pyro', 'electro', 'cryo', 'hydro', 'physical'], resTypes: ['pyro', 'electro', 'cryo'] },
    ]),
  },
  {
    id: 'ft',
    name: 'Faded Theater',
    nation: 'fontaine',
    type: 'blessing',
    trials: toTrials('ft', 'Variation', [
      { count: 15, dmgTypes: ['hydro', 'cryo', 'physical'], resTypes: ['hydro', 'cryo'] },
      { count: 10, dmgTypes: ['pyro', 'physical'], resTypes: [] },
      { count: 5, dmgTypes: ['pyro', 'electro', 'cryo'], resTypes: ['electro', 'cryo', 'geo', 'physical'] },
      { count: 5, dmgTypes: ['pyro', 'physical'], resTypes: ['geo', 'physical'] },
    ]),
  },
  {
    id: 'sors',
    name: 'Sanctum of Rainbow Spirits',
    nation: 'natlan',
    type: 'blessing',
    trials: toTrials('sors', 'The Burning Gauntlet', [
      { count: 7, dmgTypes: ['hydro', 'physical'], resTypes: ['hydro'] },
      { count: 7, dmgTypes: ['hydro', 'cryo', 'physical'], resTypes: [] },
      { count: 6, dmgTypes: ['hydro', 'cryo', 'physical'], resTypes: [] },
      { count: 3, dmgTypes: ['geo'], resTypes: [] },
    ]),
  },
  {
    id: 'dmd',
    name: 'Derelict Masonry Dock',
    nation: 'natlan',
    type: 'blessing',
    trials: toTrials('dmd', 'Deepfire Construct', [
      { count: 6, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 6, dmgTypes: ['electro', 'physical'], resTypes: [] },
      { count: 6, dmgTypes: ['electro', 'physical'], resTypes: [] },
      { count: 1, dmgTypes: ['pyro'], resTypes: ['pyro'] },
    ]),
  },
  {
    id: 'fm',
    name: 'Frostladen Machinery',
    nation: 'nodkrai',
    type: 'blessing',
    trials: toTrials('fm', 'Derivations from the Deep', [
      { count: 7, dmgTypes: ['pyro', 'hydro', 'anemo', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['pyro', 'hydro', 'anemo', 'physical'], resTypes: [] },
      { count: 2, dmgTypes: ['physical'], resTypes: [] },
      { count: 1, dmgTypes: ['physical'], resTypes: [] },
    ]),
  },
  {
    id: 'mt',
    name: "Moonchild's Treasures",
    nation: 'nodkrai',
    type: 'blessing',
    trials: toTrials('mt', 'Sacred Vault', [
      { count: 7, dmgTypes: ['electro', 'dendro', 'pyro', 'anemo', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['electro', 'dendro', 'pyro', 'anemo', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['electro', 'dendro', 'pyro', 'anemo', 'physical'], resTypes: [] },
      { count: 6, dmgTypes: ['electro'], resTypes: [] },
    ]),
  },
  {
    id: 'ig',
    name: 'Inverted Glacier',
    nation: 'snezhnaya',
    type: 'blessing',
    trials: toTrials('ig', 'Sacred Vault', [
      { count: 4, dmgTypes: ['cryo', 'physical'], resTypes: [] },
      { count: 5, dmgTypes: ['cryo', 'anemo'], resTypes: [] },
      { count: 7, dmgTypes: ['electro', 'geo', 'pyro', 'physical'], resTypes: [] },
      { count: 4, dmgTypes: ['cryo', 'pyro', 'geo'], resTypes: ['cryo'] },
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
      { count: 20, dmgTypes: ['hydro'], resTypes: ['hydro'] },
      { count: 23, dmgTypes: ['hydro', 'physical'], resTypes: ['hydro'] },
      { count: 22, dmgTypes: ['hydro', 'physical'], resTypes: ['hydro'] },
      { count: 10, dmgTypes: ['hydro', 'pyro'], resTypes: ['hydro', 'pyro'] },
    ]),
  },
  {
    id: 'hplf',
    name: 'Hidden Palace of Lianshan Formula',
    nation: 'liyue',
    type: 'forgery',
    trials: toTrials('hplf', toWeekday('Thundercloud', 'Thundering Ruins', 'Trial Grounds of Thunder'), [
      { count: 20, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 16, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 10, dmgTypes: ['electro'], resTypes: ['electro'] },
      { count: 8, dmgTypes: ['electro'], resTypes: ['electro'] },
    ]),
  },
  {
    id: 'cofs',
    name: 'Court of Flowing Sand',
    nation: 'inazuma',
    type: 'forgery',
    trials: toTrials('cofs', toWeekday('Sunken Sands', 'Altar of Sands', 'Sand Burial'), [
      { count: 18, dmgTypes: ['hydro', 'pyro'], resTypes: ['hydro', 'pyro'] },
      { count: 10, dmgTypes: ['hydro', 'pyro'], resTypes: ['hydro', 'pyro'] },
      { count: 8, dmgTypes: ['hydro', 'pyro'], resTypes: ['hydro', 'pyro'] },
      { count: 12, dmgTypes: ['electro', 'physical'], resTypes: ['electro'] },
    ]),
  },
  {
    id: 'toap',
    name: 'Tower of Abject Pride',
    nation: 'sumeru',
    type: 'forgery',
    trials: toTrials('toap', toWeekday('Tainted Clouds', 'Obsession', 'Leading Karma'), [
      { count: 12, dmgTypes: ['dendro', 'hydro', 'electro', 'physical'], resTypes: [] },
      { count: 16, dmgTypes: ['dendro', 'cryo', 'electro', 'physical'], resTypes: [] },
      { count: 10, dmgTypes: ['dendro', 'hydro', 'cryo', 'electro', 'physical'], resTypes: ['dendro'] },
      { count: 9, dmgTypes: ['dendro', 'hydro', 'physical'], resTypes: ['dendro'] },
    ]),
  },
  {
    id: 'eodt',
    name: 'Echoes of the Deep Tides',
    nation: 'fontaine',
    type: 'forgery',
    trials: toTrials('eodt', toWeekday('Robotic Ruse', 'Artisanship', 'Curious Contraptions'), [
      { count: 6, dmgTypes: ['electro', 'hydro', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['hydro', 'pyro', 'physical'], resTypes: [] },
      { count: 5, dmgTypes: ['pyro', 'electro', 'physical'], resTypes: ['pyro', 'electro'] },
      { count: 5, dmgTypes: ['hydro', 'pyro', 'electro', 'physical'], resTypes: ['pyro'] },
    ]),
  },
  {
    id: 'aw',
    name: 'Ancient Watchtower',
    nation: 'natlan',
    type: 'forgery',
    trials: toTrials('aw', toWeekday('Scrying Shadows', 'Attentive Observation', 'Estimation'), [
      { count: 7, dmgTypes: ['dendro'], resTypes: ['dendro'] },
      { count: 7, dmgTypes: ['dendro', 'physical'], resTypes: [] },
      { count: 6, dmgTypes: ['dendro', 'physical'], resTypes: ['dendro'] },
      { count: 1, dmgTypes: ['pyro'], resTypes: [], tough: true },
    ]),
  },
  {
    id: 'lm',
    name: 'Lost Mooncourt',
    nation: 'nodkrai',
    type: 'forgery',
    trials: toTrials('lm', toWeekday('Radiant Splendor', 'Prayers Sung', 'Lunar Oblation'), [
      { count: 7, dmgTypes: ['cryo', 'hydro', 'electro', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['cryo', 'hydro', 'electro', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['cryo', 'hydro', 'electro', 'physical'], resTypes: [] },
      { count: 2, dmgTypes: ['electro'], resTypes: [] },
    ]),
  },
  {
    id: 'soco',
    name: 'Scars of Cursed Obsession',
    nation: 'snezhnaya',
    type: 'forgery',
    trials: toTrials('soco', toWeekday('Cast Iron', 'Chain Track', 'Severed Steel'), [
      { count: 5, dmgTypes: ['dendro', 'anemo', 'geo', 'physical'], resTypes: [] },
      { count: 5, dmgTypes: ['dendro', 'anemo', 'cryo', 'physical'], resTypes: [] },
      { count: 4, dmgTypes: ['dendro', 'anemo', 'hydro', 'cryo', 'physical'], resTypes: [] },
      { count: 2, dmgTypes: ['cryo', 'pyro'], resTypes: [] },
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
      { count: 18, dmgTypes: ['cryo'], resTypes: ['cryo'] },
      { count: 20, dmgTypes: ['cryo', 'physical'], resTypes: ['cryo'] },
      { count: 8, dmgTypes: ['cryo'], resTypes: ['cryo'] },
      { count: 8, dmgTypes: ['cryo'], resTypes: ['cryo'] },
    ]),
  },
  {
    id: 'tm',
    name: 'Taishan Mansion',
    nation: 'liyue',
    type: 'mastery',
    trials: toTrials('tm', toWeekday('Altar of Flames', 'Heart of the Flames', 'Circle of Embers'), [
      { count: 20, dmgTypes: ['pyro'], resTypes: ['pyro'] },
      { count: 12, dmgTypes: ['pyro'], resTypes: ['pyro'] },
      { count: 8, dmgTypes: ['pyro'], resTypes: ['pyro'] },
      { count: 4, dmgTypes: ['pyro', 'physical'], resTypes: ['pyro'] },
    ]),
  },
  {
    id: 'vc',
    name: 'Violet Court',
    nation: 'inazuma',
    type: 'mastery',
    trials: toTrials('vc', toWeekday('Reign of Violet', 'Thundering Valley', 'Vine-Infested Ruins'), [
      { count: 10, dmgTypes: ['electro', 'physical'], resTypes: [] },
      { count: 8, dmgTypes: ['pyro', 'electro', 'physical'], resTypes: [] },
      { count: 10, dmgTypes: ['pyro', 'electro', 'physical'], resTypes: [] },
      { count: 8, dmgTypes: ['cryo', 'pyro', 'electro', 'physical'], resTypes: [] },
    ]),
  },
  {
    id: 'soi',
    name: 'Steeple of Ignorance',
    nation: 'sumeru',
    type: 'mastery',
    trials: toTrials('soi', toWeekday('Full Moon', 'Witticism', 'Basket of Discipline'), [
      { count: 2, dmgTypes: ['physical', 'dynamic'], resTypes: ['physical'] },
      { count: 3, dmgTypes: ['physical', 'dynamic'], resTypes: ['physical'] },
      { count: 2, dmgTypes: ['physical', 'dynamic'], resTypes: ['physical'] },
      { count: 2, dmgTypes: ['physical', 'dynamic'], resTypes: ['physical'] },
    ]),
  },
  {
    id: 'pfg',
    name: 'Pale Forgotten Glory',
    nation: 'fontaine',
    type: 'mastery',
    trials: toTrials('pfg', toWeekday('Rhyming Rhythm', 'Admonishing Engraving', 'Chiming Recitation'), [
      { count: 3, dmgTypes: ['geo', 'physical'], resTypes: ['geo'] },
      { count: 4, dmgTypes: ['dendro', 'physical'], resTypes: ['dendro'] },
      { count: 2, dmgTypes: ['geo', 'physical'], resTypes: ['geo'] },
      { count: 2, dmgTypes: ['dendro', 'physical'], resTypes: ['dendro'] },
    ]),
  },
  {
    id: 'br',
    name: 'Blazing Ruins',
    nation: 'natlan',
    type: 'mastery',
    trials: toTrials('br', toWeekday('Sublime Turning', 'Myriad Illusions', 'Return'), [
      { count: 7, dmgTypes: ['geo'], resTypes: ['geo'] },
      { count: 7, dmgTypes: ['geo', 'physical'], resTypes: [] },
      { count: 6, dmgTypes: ['geo', 'physical'], resTypes: ['geo'] },
      { count: 2, dmgTypes: ['pyro'], resTypes: ['pyro'] },
    ]),
  },
  {
    id: 'lc',
    name: 'Lightless Capital',
    nation: 'nodkrai',
    type: 'mastery',
    trials: toTrials('lc', toWeekday('Fallen City', 'Shadowed Legacy', 'Overturned Roost'), [
      { count: 7, dmgTypes: ['cryo', 'electro', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['cryo', 'electro', 'physical'], resTypes: [] },
      { count: 7, dmgTypes: ['cryo', 'electro', 'physical'], resTypes: [] },
      { count: 3, dmgTypes: ['pyro', 'cryo'], resTypes: [] },
    ]),
  },
  {
    id: 'rofg',
    name: 'Relics of the Fallen Grace',
    nation: 'snezhnaya',
    type: 'mastery',
    trials: toTrials('rofg', toWeekday('Contemplation', 'Hermitage', 'Shared Vision'), [
      { count: 6, dmgTypes: ['dendro', 'anemo', 'geo', 'physical'], resTypes: [] },
      { count: 5, dmgTypes: ['anemo'], resTypes: [] },
      { count: 9, dmgTypes: ['geo'], resTypes: [] },
      { count: 6, dmgTypes: ['geo', 'physical'], resTypes: [] },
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
          dmgTypes: ['cryo', 'hydro', 'electro', 'pyro', 'physical'],
          resTypes: ['cryo', 'hydro', 'electro'],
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
        enemy: { count: 29, dmgTypes: ['pyro', 'cryo', 'electro', 'physical'], resTypes: ['pyro', 'cryo', 'electro'] },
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
        enemy: { count: 27, dmgTypes: ['cryo', 'hydro'], resTypes: ['cryo', 'hydro'] },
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
        enemy: { count: 5, dmgTypes: ['pyro', 'electro', 'physical'], resTypes: [] },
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
        enemy: { count: 3, dmgTypes: ['geo', 'pyro', 'physical'], resTypes: ['geo', 'pyro'] },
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
        enemy: { count: 16, dmgTypes: ['pyro', 'cryo', 'electro', 'geo', 'anemo', 'physical'], resTypes: ['geo'] },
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
        enemy: { count: 3, dmgTypes: ['physical'], resTypes: ['physical'] },
      },
      {
        id: 'hpgf_tomv',
        name: 'Travels of the Moonlit Venturer',
        enemy: { count: 24, dmgTypes: ['pyro', 'hydro', 'cryo', 'electro'], resTypes: ['pyro'] },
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
        enemy: { count: 2, dmgTypes: ['electro', 'pyro', 'physical'], resTypes: [] },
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
        enemy: { count: 6, dmgTypes: ['pyro', 'hydro', 'physical'], resTypes: ['pyro', 'hydro'] },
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
        enemy: { count: 10, dmgTypes: ['electro', 'pyro', 'hydro', 'physical'], resTypes: [] },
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
        enemy: { count: 8, dmgTypes: ['pyro', 'hydro', 'cryo', 'physical'], resTypes: ['hydro'] },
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
        enemy: { count: 22, dmgTypes: ['electro', 'geo', 'pyro', 'physical'], resTypes: [] },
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
        enemy: { count: 23, dmgTypes: ['hydro', 'dendro', 'cryo', 'electro', 'anemo', 'physical'], resTypes: [] },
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
          dmgTypes: ['cryo', 'electro', 'anemo', 'dendro', 'dynamic', 'physical'],
          resTypes: ['physical'],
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
        enemy: { count: 14, dmgTypes: ['dendro', 'cryo', 'hydro', 'electro', 'physical'], resTypes: [] },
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
        enemy: {
          count: 18,
          dmgTypes: ['dendro', 'cryo', 'hydro', 'geo', 'anemo', 'electro', 'physical'],
          resTypes: [],
        },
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
        enemy: { count: 12, dmgTypes: ['dendro', 'hydro', 'electro', 'anemo', 'physical'], resTypes: [] },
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
        enemy: { count: 20, dmgTypes: ['cryo', 'electro', 'hydro', 'physical'], resTypes: [] },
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
          dmgTypes: ['electro', 'hydro', 'pyro', 'dendro', 'geo', 'physical'],
          resTypes: ['electro', 'hydro', 'pyro'],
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
        enemy: { count: 6, dmgTypes: ['pyro', 'dendro', 'geo', 'electro', 'physical'], resTypes: ['geo', 'electro'] },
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
        enemy: { count: 10, dmgTypes: ['hydro', 'cryo', 'electro', 'physical'], resTypes: ['hydro'] },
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
        enemy: { count: 2, dmgTypes: ['dendro', 'hydro'], resTypes: [] },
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
        enemy: { count: 8, dmgTypes: ['electro', 'dendro', 'geo', 'anemo', 'hydro', 'physical'], resTypes: [] },
      },
    ],
  },
] as const

const GENSHIN_DOMAIN_IDS = [...new Set(GENSHIN_DOMAINS.map(({ id }) => id))] as const
const GENSHIN_DOMAIN_TRIALS = [...GENSHIN_DOMAINS.flatMap(({ trials }) => trials)] as const
const GENSHIN_DOMAIN_TRIAL_IDS = [...new Set(GENSHIN_DOMAIN_TRIALS.map(({ id }) => id))] as const
const GENSHIN_DOMAIN_BY_TRIAL = {
  ...Object.fromEntries(GENSHIN_DOMAINS.flatMap((domain) => domain.trials.map(({ id }) => [id, domain] as const))),
} as const

export {
  DOMAIN_TYPES,
  GENSHIN_DOMAIN_BY_TRIAL,
  GENSHIN_DOMAIN_IDS,
  GENSHIN_DOMAIN_TRIAL_IDS,
  GENSHIN_DOMAIN_TRIALS,
  GENSHIN_DOMAINS,
  getTrialName,
  getTrialNames,
  type DomainType,
  type GenshinDomain,
  type GenshinDomainTrial,
}
