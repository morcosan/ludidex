import { type CSSProperties, type ReactNode } from 'react'

export interface IconLabelBaseProps extends ReactProps {
  size?: 'xs' | 'sm' | 'md'
  labelPos?: 'left' | 'right' | 'none'
  tooltip?: string
  className?: string
  style?: CSSProperties
}

export interface IconLabelProps extends IconLabelBaseProps {
  label: string
  icon: ReactNode
  size?: 'xs' | 'sm' | 'md'
  labelPos?: 'left' | 'right' | 'none'
  tooltip?: string
  className?: string
  style?: CSSProperties
}

export const IconLabel = (props: IconLabelProps) => {
  const { label, icon, size = 'md', labelPos = 'right', tooltip, className, style } = props
  const showLabel = labelPos !== 'none'
  const sizeClasses = {
    xs: { icon: 'size-xs-6', text: 'leading-1 text-size-xs' },
    sm: { icon: 'size-xs-7', text: 'leading-1 text-size-xs' },
    md: { icon: 'size-xs-9', text: 'leading-1 text-size-sm' },
  }

  return (
    <span
      title={tooltip || label}
      className={cx(
        'inline-flex items-center',
        labelPos === 'left' ? 'gap-xs-2' : 'gap-xs-1',
        labelPos === 'none' && 'cursor-help',
        className,
      )}
      style={style}
    >
      {/* LABEL */}
      {showLabel && labelPos === 'left' && <span className={sizeClasses[size].text}>{label}</span>}

      {/* ICON */}
      <span
        role={showLabel ? undefined : 'img'}
        aria-label={showLabel ? undefined : label}
        aria-hidden={showLabel ? true : undefined}
        className={cx('flex-center relative flex', sizeClasses[size].icon)}
      >
        {icon}
      </span>

      {/* LABEL */}
      {showLabel && labelPos === 'right' && <span className={sizeClasses[size].text}>{label}</span>}
    </span>
  )
}
