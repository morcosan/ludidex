import { Card } from '@design-system'

interface NavMenuProps {
  opened: boolean
}

export const NavMenu = ({ opened }: NavMenuProps) => {
  return (
    <div
      className={cx(
        'w-character-card z-navbar absolute inset-y-0 left-0',
        'duration-md transition-transform ease-in-out',
        opened ? 'translate-x-0' : 'translate-x-[-110%]',
      )}
    >
      <Card className="h-full w-full">
        <div />
      </Card>
    </div>
  )
}
