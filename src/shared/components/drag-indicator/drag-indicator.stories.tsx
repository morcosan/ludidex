import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { DragIndicator, type DragIndicatorProps } from './drag-indicator'

const meta: Meta = {
  title: 'App / Components / Drag Indicator',
  ...defineMeta(DragIndicator, {
    props: {
      direction: 'vertical',
      dragging: true,
    },
    inlineRadios: ['direction'],
    clearDefaults: ['dragging'],

    render: (props: DragIndicatorProps) => (
      <div className="relative">
        <div className="size-md-0 bg-color-bg-skeleton rounded-md" />
        <DragIndicator {...props} />
      </div>
    ),
  }),
}

const Default: StoryObj<typeof DragIndicator> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
