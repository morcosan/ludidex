import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_CHARACTERS } from '../../data'
import { CharacterAvatar } from './character-avatar'

const meta: Meta = {
  title: 'App / Components / Character Avatar',
  ...defineMeta(CharacterAvatar, {
    props: {
      character: GENSHIN_CHARACTERS.find((character) => character.id === 'vodyanitsa'),
      className: 'h-md-4 w-md-4',
    },
    clearDefaults: ['character'],
    hasRef: true,
  }),
}

const Default: StoryObj<typeof CharacterAvatar> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
