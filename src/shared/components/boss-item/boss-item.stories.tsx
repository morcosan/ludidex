import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_BOSSES } from '../../data'
import { BossItem } from './boss-item'

const meta: Meta = {
  title: 'App / Components / Boss Item',
  ...defineMeta(BossItem, {
    props: {
      boss: GENSHIN_BOSSES.find((boss) => boss.id === 'ah'),
      selected: false,
      sortLabel: '',
      className: '',
    },
    events: ['onClick'],
    clearDefaults: ['boss'],
  }),
}

const Default: StoryObj<typeof BossItem> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
