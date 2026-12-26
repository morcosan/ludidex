import { type ThemeTokens, useThemeService } from '@design-system'
import { type CSSProperties, type ReactNode } from 'react'

export interface ItemListTokenKeys {
  itemWidth: keyof ThemeTokens['spacing']
  minGap: keyof ThemeTokens['spacing']
  maxGap: keyof ThemeTokens['spacing']
}

export interface ItemListProps {
  tokenKeys: ItemListTokenKeys
  renderCells: (style: CSSProperties) => ReactNode
  maxCols?: number
  className?: string
}

export const ItemList = (props: ItemListProps) => {
  const { tokenKeys, renderCells, maxCols = 30, className } = props
  const { tokens } = useThemeService()

  const cellStyle: CSSProperties = {
    display: 'flex',
    flex: 1,
    minWidth: 'fit-content',
    maxWidth: 'calc({itemWidth} + {maxGapX} - {minGapX})'
      .replace('{itemWidth}', tokens.spacing[tokenKeys.itemWidth])
      .replace('{maxGapX}', tokens.spacing[tokenKeys.maxGap])
      .replace('{minGapX}', tokens.spacing[tokenKeys.minGap]),
    marginBottom: tokens.spacing[tokenKeys.maxGap],
  }
  const listStyle: CSSProperties = {
    gap: `0 ${tokens.spacing[tokenKeys.minGap]}`,
    marginBottom: `calc(-1 * ${tokens.spacing[tokenKeys.maxGap]})`,
  }

  return (
    <div className={className}>
      <ul className="flex flex-wrap" style={listStyle}>
        {/* CELLS */}
        {renderCells(cellStyle)}

        {/* SPACE FILLER */}
        {Array.from({ length: maxCols }, (_, index) => (
          <li key={index} className="flex-1" style={{ minWidth: tokens.spacing[tokenKeys.itemWidth] }} />
        ))}
      </ul>
    </div>
  )
}
