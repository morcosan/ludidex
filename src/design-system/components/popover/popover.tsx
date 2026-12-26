import { useThemeService } from '@design-system'
import { type CSSObject } from '@emotion/react'
import { Popover as MantinePopover } from '@mantine/core'
import '@mantine/core/styles/Popover.css'
import { useEffect, useId, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'

type MantinePopoverProps = ComponentProps<typeof MantinePopover>
type PopoverMiddlewares = MantinePopoverProps['middlewares']
type PopoverWidth = MantinePopoverProps['width']
type PopoverTransitionProps = MantinePopoverProps['transitionProps']

export interface PopoverProps extends ReactProps {
  /**
   * Slots
   */
  /** Content for the trigger element */
  trigger: ReactNode
  /** Content for the dropdown element */
  children?: ReactNode

  /**
   * Props
   */
  /** Flag for controlling the popover display */
  opened?: boolean
  /** Flag for opening the popover when hovering the trigger */
  hoverable?: boolean
  /** Position of popover when it's opened */
  position?:
    | 'top-start'
    | 'top'
    | 'top-end'
    | 'bottom-start'
    | 'bottom'
    | 'bottom-end'
    | 'left-start'
    | 'left'
    | 'left-end'
    | 'right-start'
    | 'right'
    | 'right-end'
  /** Offset between the trigger and dropdown */
  offset?: number
  /** Width of the dropdown, or `target` to match the trigger */
  width?: PopoverWidth
  /** Floating UI middleware configuration */
  middlewares?: PopoverMiddlewares
  /** Mantine dropdown role configuration */
  withRoles?: boolean
  /** Transition props for the dropdown */
  transitionProps?: PopoverTransitionProps
  /** CSS class attribute for the dropdown element */
  className?: string
  /** CSS style attribute for the dropdown element */
  style?: CSSProperties

  /**
   * Events
   */
  /** Event emitted when the popover opens or closes */
  onChange?: (opened: boolean) => void
}

export const Popover = (props: PopoverProps) => {
  const {
    trigger,
    children,
    opened,
    hoverable,
    position = 'top',
    offset = 4,
    width,
    middlewares,
    withRoles,
    transitionProps,
    className,
    style,
    onChange,
  } = props
  const { tokens } = useThemeService()
  const popoverId = useId()
  const [innerOpened, setInnerOpened] = useState(false)
  const closeTimeoutRef = useRef<number | undefined>(undefined)
  const hoverTimeoutRef = useRef<number | undefined>(undefined)
  const isOpened = opened ?? innerOpened

  const surfaceCss: CSSObject = {
    overflow: 'auto',
    padding: `${tokens.spacing['xs-2']} ${tokens.spacing['xs-3']}`,
    border: `1px solid ${tokens.color['border-surface']}`,
    borderRadius: tokens.radius['sm'],
    backgroundColor: tokens.color['bg-card'],
    color: tokens.color['text-default'],
    boxShadow: tokens.shadow['md'],
  }

  const handleChange = (value: boolean, canEmit: boolean = true) => {
    setInnerOpened(value)
    if (canEmit) onChange?.(value)
  }
  const handleClick = (event: ReactMouseEvent<HTMLSpanElement>) => {
    if (!isValidTarget(event)) return
    handleChange(!isOpened, opened === undefined)
  }
  const handleClickCapture = (event: ReactMouseEvent<HTMLSpanElement>) => {
    if (!isValidTarget(event)) return
    // Avoid concurrency between hover and click
    if (hoverTimeoutRef.current !== undefined) {
      event.preventDefault()
      event.stopPropagation()
    }
  }
  const isValidTarget = (event: ReactMouseEvent<HTMLSpanElement>) => {
    // When using portal, React still bubbles synthetic events
    return event.currentTarget.contains(event.target as Node)
  }
  const handleHoverEnter = () => {
    clearHoverTimeout()
    clearCloseTimeout()
    if (!isOpened) {
      handleChange(true)
      hoverTimeoutRef.current = window.setTimeout(clearHoverTimeout, 500)
    }
  }
  const handleHoverLeave = () => {
    clearCloseTimeout()
    closeTimeoutRef.current = window.setTimeout(() => handleChange(false), 200)
  }
  const clearHoverTimeout = () => {
    window.clearTimeout(hoverTimeoutRef.current)
    hoverTimeoutRef.current = undefined
  }
  const clearCloseTimeout = () => {
    window.clearTimeout(closeTimeoutRef.current)
    closeTimeoutRef.current = undefined
  }

  useEffect(() => {
    return () => {
      clearHoverTimeout()
      clearCloseTimeout()
    }
  }, [])

  const popover = (
    <MantinePopover
      opened={hoverable ? isOpened : opened}
      position={position}
      offset={offset}
      width={width}
      zIndex={tokens.zIndex['dropdown']}
      middlewares={middlewares}
      withRoles={withRoles}
      transitionProps={transitionProps}
      onChange={hoverable ? handleChange : onChange}
    >
      <MantinePopover.Target data-popover-trigger={popoverId}>{trigger}</MantinePopover.Target>
      <MantinePopover.Dropdown
        css={surfaceCss}
        className={className}
        style={style}
        data-popover-dropdown={popoverId}
        onMouseEnter={hoverable ? handleHoverEnter : undefined}
        onMouseLeave={hoverable ? handleHoverLeave : undefined}
      >
        {children}
      </MantinePopover.Dropdown>
    </MantinePopover>
  )

  return hoverable ? (
    <span
      style={{ display: 'contents' }}
      onMouseEnter={handleHoverEnter}
      onMouseLeave={handleHoverLeave}
      onClickCapture={handleClickCapture}
      onClick={handleClick}
    >
      {popover}
    </span>
  ) : (
    popover
  )
}
