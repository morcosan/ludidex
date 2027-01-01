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
  centered?: boolean
  maxCols?: number
  className?: string
}

export const ItemList = (props: ItemListProps) => {
  const { tokenKeys, renderCells, centered, maxCols = 30, className } = props
  const { tokens } = useThemeService()
  const itemWidth = tokens.spacing[tokenKeys.itemWidth]
  const minGap = tokens.spacing[tokenKeys.minGap]
  const maxGap = tokens.spacing[tokenKeys.maxGap]

  const cellStyle: CSSProperties = {
    display: 'flex',
    flex: 1,
    minWidth: 'fit-content',
    maxWidth: 'calc({itemWidth} + {maxGapX} - {minGapX})'
      .replace('{itemWidth}', itemWidth)
      .replace('{maxGapX}', maxGap)
      .replace('{minGapX}', minGap),
    marginBottom: maxGap,
  }
  const listStyle: CSSProperties = {
    gap: `0 ${minGap}`,
    marginBottom: `calc(-1 * ${maxGap})`,
  }

  return (
    <div className={className}>
      <ul className={cx('flex flex-wrap', centered ? 'justify-center' : '')} style={listStyle}>
        {/* CELLS */}
        {renderCells(cellStyle)}

        {/* SPACE FILLER */}
        {Array.from({ length: maxCols }, (_, index) => (
          <li key={index} className="flex-1" style={{ minWidth: itemWidth, maxWidth: itemWidth }} />
        ))}
      </ul>
    </div>
  )
}
