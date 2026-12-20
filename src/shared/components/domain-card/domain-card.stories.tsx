import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_DOMAINS } from '../../data'
import { useUserDataStore } from '../../state/use-user-data'
import { EMPTY_USER_DATA } from '../../state/utils'
import { DomainCard } from './domain-card'

const TEAM_A_ID = 'sandrone_odette'
const TEAM_B_ID = 'vodyanitsa_yaemiko'
const TEAM_C_ID = 'sandrone_vodyanitsa'

const meta: Meta = {
  title: 'App / Components / Domain Card',
  ...defineMeta(DomainCard, {
    props: {
      domain: GENSHIN_DOMAINS.find((domain) => domain.id === 'mc'),
      className: 'h-xl-8',
    },
    events: ['onClose', 'onSave'],
    clearDefaults: ['domain'],
  }),
  beforeEach: () => {
    useUserDataStore.setState({
      userData: {
        ...EMPTY_USER_DATA,
        genshin: {
          teams: {
            [TEAM_A_ID]: { name: 'Team A', domainTrials: { mc_1: 34, mc_2: 58 } },
            [TEAM_B_ID]: { name: 'Team B', domainTrials: { mc_1: 0, mc_2: 41 } },
            [TEAM_C_ID]: { name: 'Team C', domainTrials: { mc_1: 0, mc_2: 0 } },
          },
        },
      },
    })
  },
}

const Default: StoryObj<typeof DomainCard> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
