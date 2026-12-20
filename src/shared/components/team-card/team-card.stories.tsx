import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { type TeamData } from '../../state/types'
import { useUserDataStore } from '../../state/use-user-data'
import { EMPTY_USER_DATA } from '../../state/utils'
import { TeamCard } from './team-card'

const team: TeamData = {
  id: 'sandrone_odette_vodyanitsa_yaemiko',
  charIds: ['sandrone', 'odette', 'vodyanitsa', 'yaemiko'],
  name: 'Stellar Sandrone DPS',
  rating: 10,
  tags: ['DPS', 'Main'],
  notes: 'Strong synergy with a flexible rotation',
  tierLists: { synergy: 'S', story: 'A', aesthetic: 'B', affinity: 'SS' },
  bossFights: { ah: 2, ch: 155 },
  domainTrials: { purification1: 1, purification2: 3 },
}

const meta: Meta = {
  title: 'App / Components / Team Card',
  ...defineMeta(TeamCard, {
    props: {
      team,
      opened: true,
      editing: false,
      unsaved: false,
      className: 'h-xl-8',
    },
    events: ['onClose', 'onSave', 'onDelete'],
    clearDefaults: ['team'],
  }),
  beforeEach: () => {
    useUserDataStore.setState({
      userData: {
        ...EMPTY_USER_DATA,
        genshin: {
          characters: {
            sandrone: { status: 'main' },
            odette: { status: 'main' },
            vodyanitsa: { status: 'main' },
            yaemiko: { status: 'main' },
          },
          teams: {
            [team.id]: {
              name: team.name,
              rating: team.rating,
              tags: team.tags,
              notes: team.notes,
              tierLists: team.tierLists,
              bossFights: team.bossFights,
              domainTrials: team.domainTrials,
            },
          },
        },
      },
    })
  },
}

const Default: StoryObj<typeof TeamCard> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
