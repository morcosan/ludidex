import { Button } from '@design-system'
import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { type ComponentProps, useEffect, useState } from 'react'
import { MobileDrawer } from './mobile-drawer'

type MobileDrawerProps = ComponentProps<typeof MobileDrawer>

const meta: Meta = {
  title: 'App / Components / Mobile Drawer',
  ...defineMeta(MobileDrawer, {
    slots: {
      children: 'Drawer content',
    },
    props: {
      opened: false,
      position: 'right',
    },
    inlineRadios: ['position'],

    render: (props: MobileDrawerProps) => {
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
          <MobileDrawer {...props} opened={opened} />
        </>
      )
    },
  }),
}

const Default: StoryObj<typeof MobileDrawer> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
