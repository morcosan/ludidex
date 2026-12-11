import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_CHARACTERS } from '../../data'
import { CharacterItem } from './character-item'

const meta: Meta = {
  title: 'App / Components / Character Item',
  ...defineMeta(CharacterItem, {
    slots: {
      children: '',
    },
    props: {
      character: GENSHIN_CHARACTERS.find((character) => character.id === 'vodyanitsa'),
      size: 'md',
      selected: false,
      disabled: false,
      tooltip: '',
      topLabel: '',
      botLabel: '',
      sortLabel: '',
    },
    events: ['onClick'],
    inlineRadios: ['size'],
    clearDefaults: ['character'],
    hasRef: true,
  }),
}

const Default: StoryObj<typeof CharacterItem> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
