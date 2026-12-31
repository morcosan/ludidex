import { Button } from '@design-system'
import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { AppDrawer, type AppDrawerProps } from './app-drawer'

const meta: Meta = {
  title: 'App / Components / App Drawer',
  ...defineMeta(AppDrawer, {
    slots: {
      children: 'Drawer content',
    },
    props: {
      opened: false,
      viewport: 'desktop',
      position: 'right',
      className: 'bg-color-white w-xl-0',
    },
    inlineRadios: ['viewport', 'position'],

    render: (props: AppDrawerProps) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [opened, setOpened] = useState(props.opened)

      // eslint-disable-next-line react-hooks/rules-of-hooks
      useEffect(() => {
        setOpened(props.opened)
      }, [props.opened])

      return (
        <>
          <Button variant="default" onClick={() => setOpened((current) => !current)}>
            Open drawer
          </Button>
          <AppDrawer {...props} opened={opened} />
        </>
      )
    },
  }),
}

const Default: StoryObj<typeof AppDrawer> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
