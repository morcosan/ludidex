import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { GhostlyItem, type GhostlyItemProps } from './ghostly-item'

const meta: Meta = {
  title: 'App / Components / Ghostly Item',
  ...defineMeta(GhostlyItem, {
    slots: {
      children: 'Ghostly content',
    },
    props: {
      duration: 3000,
      className: 'bg-color-bg-card p-xs-5',
    },
    events: ['onTimeout'],
    hasRef: true,

    render: (props: GhostlyItemProps) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [key, setKey] = useState(0)
      return (
        <GhostlyItem
          {...props}
          key={key}
          onTimeout={() => {
            props.onTimeout?.()
            setKey((key) => key + 1)
          }}
        />
      )
    },
  }),
}

const Default: StoryObj<typeof GhostlyItem> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
