import { Button, useDataProps } from '@design-system'
import { type ReactNode } from 'react'

export interface NavButtonProps extends ReactProps {
  icon: ReactNode
  label: string
  selected?: boolean
  onClick?: (event: ReactMouseEvent) => void
}

export const NavButton = (props: NavButtonProps) => {
  const { icon, label, selected, className, style, onClick } = props
  const dataProps = useDataProps(props)

  return (
    <Button
      variant="menu-default"
      size="xl"
      state={selected ? 'selected' : 'active'}
      className={cx('rounded-md!', className)}
      classNames={{ surface: 'rounded-md!', content: 'gap-xs-2 flex-center! pt-xs-0 flex-col' }}
      style={style}
      {...dataProps}
      onClick={onClick}
    >
      {icon}
      <span className="text-size-xxs w-full truncate">{label}</span>
    </Button>
  )
}
