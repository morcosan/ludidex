import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'


export {}
declare global {
  type FontIcons<T extends string> = Record<T, IconDefinition>
}
