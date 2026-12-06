import { type ReactNode } from 'react'

export type RankValue = string | number | null | undefined

export interface ListingClassNames {
  list: string
  row: string
}

export interface RenderItemParam<T> {
  item: T
  ref?: (element: Element | null) => void
  className?: string
  children?: ReactNode
}
