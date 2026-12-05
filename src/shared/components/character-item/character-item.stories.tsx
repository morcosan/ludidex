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
      status: 'main',
      size: 'md',
      selected: false,
      disabled: false,
      draggable: false,
      tooltip: '',
      labelTop: '',
      labelBottom: '',
    },
    events: ['onClick', 'onDrag'],
    inlineRadios: ['status', 'size'],
    clearDefaults: ['character', 'status'],
  }),
}

const Default: StoryObj<typeof CharacterItem> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
