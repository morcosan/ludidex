import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { Popover, type PopoverProps } from './popover'

const meta: Meta = {
  title: 'Design System / Components / Popover',
  ...defineMeta(Popover, {
    slots: {
      trigger: '<button class="bg-color-grey-6 p-xs-2">Trigger</button>',
      children: 'Popover content',
    },
    props: {
      opened: undefined,
      hoverable: false,
      position: 'top',
      offset: 4,
      width: undefined,
      middlewares: undefined,
      withRoles: undefined,
      className: 'max-w-md-9 truncate',
      style: {},
    },
    events: ['onChange'],
    inlineRadios: ['position'],

    render(props: PopoverProps) {
      return <Popover {...props} trigger={<div dangerouslySetInnerHTML={{ __html: props.trigger as string }} />} />
    },
  }),
}

const Default: StoryObj<typeof Popover> = {
  tags: ['controls', 'autodocs'],
}

export default meta
export { Default }
