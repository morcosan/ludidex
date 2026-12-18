import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_BOSSES } from '../../data'
import { BossCard } from './boss-card'

const meta: Meta = {
  title: 'App / Components / Boss Card',
  ...defineMeta(BossCard, {
    props: {
      boss: GENSHIN_BOSSES.find((boss) => boss.id === 'ah'),
      className: 'h-xl-8',
    },
    events: ['onClose', 'onSave'],
    clearDefaults: ['boss'],
  }),
}

const Default: StoryObj<typeof BossCard> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
