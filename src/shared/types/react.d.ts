import type {
  ChangeEvent,
  CSSProperties,
  FocusEvent,
  JSXElementConstructor,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from 'react'

declare module 'react' {
  interface CSSProperties {
    [key: string]: string | number | undefined
  }
  interface HTMLAttributes {
    'data-testid'?: string
  }
}

export {}
declare global {
  type JsxProps<C> = C extends JsxFn<infer P> ? P : unknown
  type JsxFn<P = ReactProps> = JSXElementConstructor<P>

  type ReactChangeEvent<T = unknown> = ChangeEvent<T>
  type ReactFocusEvent<T = Element> = FocusEvent<T>
  type ReactKeyboardEvent<T = Element> = KeyboardEvent<T>
  type ReactMouseEvent<T = Element> = MouseEvent<T>
  type ReactDragData<T> = { value: T }
  type ReactDropData<T> = { value: T }

  interface ReactProps<T = any> extends HtmlDataProps {
    id?: string
    className?: string
    style?: CSSProperties
    children?: ReactNode
    onFocus?: (event: ReactFocusEvent) => void
    onBlur?: (event: ReactFocusEvent) => void
    ref?: Ref<T>
  }

  interface HtmlDataProps {
    'data-testid'?: string
    [key: `data-${string}`]: string | number | boolean | undefined
  }
}
