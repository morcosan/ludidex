import { Button } from '@design-system'
import { defineMeta, loremText } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { UnsavedModal, type UnsavedModalProps } from './unsaved-modal'

const meta: Meta = {
  title: 'App / Components / Unsaved Modal',
  ...defineMeta(UnsavedModal, {
    props: {
      opened: false,
      owner: {
        avatar: <span className="bg-color-bg-skeleton size-sm-3 block rounded-md" />,
        title: 'Card owner',
        subtitle: 'Card subtitle',
      },
      changes: Array.from({ length: 10 }, (_, index) => ({
        label: `Change ${index + 1}`,
        oldValue: loremText(),
        newValue: loremText(),
      })),
    },
    events: ['onCancel', 'onDiscard', 'onSave'],
    clearDefaults: ['changes'],

    render: (props: UnsavedModalProps) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [opened, setOpened] = useState(props.opened)

      // eslint-disable-next-line react-hooks/rules-of-hooks
      useEffect(() => {
        setOpened(props.opened)
      }, [props.opened])

      return (
        <>
          <Button variant="default" onClick={() => setOpened(true)}>
            Open modal
          </Button>

          <UnsavedModal
            {...props}
            opened={opened}
            onCancel={() => {
              setOpened(false)
              props.onCancel?.()
            }}
            onDiscard={() => {
              setOpened(false)
              props.onDiscard?.()
            }}
            onSave={() => {
              setOpened(false)
              props.onSave?.()
            }}
          />
        </>
      )
    },
  }),
}

const Default: StoryObj<typeof UnsavedModal> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
