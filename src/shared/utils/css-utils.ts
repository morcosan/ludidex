import { type CSSObject } from '@emotion/react'

export const CSS__GLASS_BG: CSSObject = {
  backgroundColor: 'var(--ds-color-bg-page)',
  border: '1px solid var(--ds-color-white-alpha-9)',
  borderRadius: 'var(--ds-radius-lg)',
  boxShadow: 'var(--ds-shadow-below-sm)',
  backdropFilter: 'blur(var(--ds-blur-md))',
}

export const DESKTOP_LAYOUT_MARGIN = 'var(--ds-spacing-xs-4)'
export const MOBILE_LAYOUT_MARGIN = 'var(--ds-spacing-xs-2)'
export const MOBILE_NAVBAR_HEIGHT = 'calc(var(--ds-spacing-field-h-xl) + 2 * var(--ds-spacing-xs-1) + 2px)'
