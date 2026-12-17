import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { ListHeader } from './list-header'

const meta: Meta = {
  title: 'App / Components / List Header',
  ...defineMeta(ListHeader, {
    props: {
      title: 'Items',
      itemCount: 123,
      viewLabel: '',
      filterCount: 2,
      search: '',
      surface: 'glass',
      className: '',
    },
    inlineRadios: ['surface'],
    clearDefaults: ['title', 'itemCount', 'viewLabel', 'filterCount', 'search', 'surface'],
  }),
}

const Default: StoryObj<typeof ListHeader> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
