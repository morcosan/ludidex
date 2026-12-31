import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { NavButton } from './nav-button'

const meta: Meta = {
  title: 'App / Components / Nav Button',
  ...defineMeta(NavButton, {
    slots: {
      icon: '☰',
      label: 'Menu',
    },
    props: {
      selected: false,
      className: '',
      style: {},
    },
    events: ['onClick'],
    clearDefaults: ['icon', 'label'],
  }),
}

const Default: StoryObj<typeof NavButton> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
