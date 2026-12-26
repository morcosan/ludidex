import { type CSSProperties, type ReactNode } from 'react'

export type RankValue = string | number | null | undefined

export interface ListingClassNames {
  list: string
  row: string
  cell?: string
}

export interface RenderCellProps<T> {
  item: T
  itemClass?: string
  cellClass?: string
  cellStyle?: CSSProperties
  itemChildren?: ReactNode
  cellChildren?: ReactNode
  ref?: (element: Element | null) => void
}
