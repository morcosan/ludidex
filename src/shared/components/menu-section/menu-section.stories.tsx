import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { MenuSection } from './menu-section'

const meta: Meta = {
  title: 'App / Components / Menu Section',
  ...defineMeta(MenuSection, {
    slots: {
      children: 'Content',
      actions: 'Actions',
    },
    props: {
      id: 'example-id',
      title: 'Title',
      surface: 'glass',
      className: 'w-lg-9',
      classNames: { header: '', body: '' },
      style: {},
    },
    inlineRadios: ['surface'],
    clearDefaults: ['title'],
  }),
}

const Default: StoryObj<typeof MenuSection> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
