import { Card } from '@design-system'

interface NavMenuProps {
  opened: boolean
}

export const NavMenu = ({ opened }: NavMenuProps) => {
  return (
    <div
      className={cx(
        'z-navbar absolute inset-y-0 left-0',
        'duration-md transition-transform ease-in-out',
        opened ? 'translate-x-0' : 'translate-x-[-110%]',
      )}
    >
      <Card className="w-character-card h-full">
        <div />
      </Card>
    </div>
  )
}
