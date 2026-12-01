import { IconButton, type IconButtonSize, TextField, type TextFieldSize } from '@design-system'
import { faMagnifyingGlass, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { debounce } from 'lodash-es'
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

export interface SearchFieldProps extends ReactProps {
  /**
   * Props
   */
  id: string
  value: string
  label: string
  size?: TextFieldSize
  rounded?: boolean
  disabled?: boolean
  className?: string
  style?: CSSProperties

  /**
   * Events
   */
  onChange?: (value: string) => void
  onBlur?: () => void
}

export const SearchField = (props: SearchFieldProps) => {
  const { id, value, label, size = 'md', rounded, disabled, onChange, onBlur, className, style } = props
  const { t } = useTranslation()
  const [innerValue, setInnerValue] = useState(value)
  const debouncedFnRef = useRef<ReturnType<typeof debounce>>(null)
  const onChangeRef = useRef(onChange)
  const isPendingRef = useRef(false)

  const iconClass = ((): string => {
    if (size === 'xs') return cx(rounded ? 'ml-xs-2 -mr-xs-1' : 'ml-xs-2 -mr-xs-1', 'text-size-xs')
    if (size === 'sm') return cx(rounded ? 'ml-xs-2 -mr-xs-1' : 'ml-xs-2 -mr-xs-1', 'text-size-sm')
    if (size === 'md') return cx(rounded ? 'ml-xs-3 -mr-xs-1' : 'ml-xs-2 -mr-xs-2', 'text-size-md')
    if (size === 'lg') return cx(rounded ? 'ml-xs-3 -mr-xs-2' : 'ml-xs-3 -mr-xs-2', 'text-size-md')
    if (size === 'xl') return cx(rounded ? 'ml-xs-4 -mr-xs-3' : 'ml-xs-4 -mr-xs-3', 'text-size-md')
    return ''
  })()

  const clearButtonSize = ((): IconButtonSize => {
    if (size === 'xs') return 'xs'
    if (size === 'sm') return 'xs'
    if (size === 'md') return 'sm'
    if (size === 'lg') return 'sm'
    if (size === 'xl') return 'md'
    return 'xs'
  })()

  const handleChange = useCallback((value: string) => {
    setInnerValue(value)
    isPendingRef.current = true
    debouncedFnRef.current?.(value)
  }, [])

  const handleBlur = () => {
    debouncedFnRef.current?.flush()
    onBlur?.()
  }

  useEffect(() => {
    debouncedFnRef.current = debounce((value: string) => {
      isPendingRef.current = false
      onChangeRef.current?.(value)
    }, 300)
    return () => debouncedFnRef.current?.cancel()
  }, [])

  useEffect(() => {
    if (!isPendingRef.current) {
      setInnerValue(value)
    }
  }, [value])

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  return (
    <TextField
      value={innerValue}
      disabled={disabled}
      id={id}
      size={size}
      placeholder={t('general.placeholder.search')}
      ariaLabel={label}
      prefix={
        <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden className={cx(iconClass, disabled && 'opacity-40')} />
      }
      suffix={
        innerValue && (
          <IconButton
            tooltip={t('general.action.clearSearch')}
            state={disabled ? 'disabled' : 'active'}
            variant="optional"
            size={clearButtonSize}
            onClick={() => handleChange('')}
          >
            <FontAwesomeIcon icon={faXmark} aria-hidden className="h-xs-7" />
          </IconButton>
        )
      }
      className={cx(className, rounded && 'rounded-xl! before:rounded-xl!')}
      style={style}
      onChange={handleChange}
      onBlur={handleBlur}
    />
  )
}
