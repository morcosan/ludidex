import { Card, TextHighlight } from '@design-system'
import { type CharacterData } from '../../state/types'
import { useItemBase } from '../_shared/use-item-base'
import { CharacterAvatar } from '../character-avatar/character-avatar'

interface ClassNames {
  size: string
  name: string
}

export interface CharacterItemProps extends ReactProps<HTMLDivElement | HTMLButtonElement | HTMLAnchorElement> {
  character: CharacterData
  size?: 'sm' | 'md' | 'lg'
  selected?: boolean
  disabled?: boolean
  tooltip?: string
  topLabel?: string | null
  botLabel?: string | null
  sortLabel?: string | null
  search?: string
  className?: string
  onClick?: (character: CharacterData) => void
}

export const CharacterItem = (props: CharacterItemProps) => {
  const {
    character,
    size = 'md',
    selected,
    disabled,
    tooltip,
    topLabel,
    botLabel,
    sortLabel,
    search,
    className,
    children,
    onClick,
    ref,
  } = props
  const { renderTopLabel, renderBotLabel, renderSortLabel } = useItemBase()
  const hasName = size !== 'sm'

  const classNames = ((): ClassNames => {
    if (size === 'sm') return { size: 'w-md-1', name: '' }
    if (size === 'md') return { size: 'w-md-2', name: 'py-px' }
    if (size === 'lg') return { size: 'w-md-4', name: 'py-xs-0' }
    return { size: '', name: '' }
  })()

  return (
    <Card
      ref={ref}
      state={disabled ? 'disabled' : selected ? 'selected' : 'active'}
      tooltip={tooltip || (size === 'sm' ? character.name : undefined)}
      className={className}
      classNames={{
        surface: cx(hasName ? 'p-xs-0!' : 'p-px!'),
        content: 'relative flex w-full flex-col',
      }}
      data-character-item
      onClick={() => onClick?.(character)}
    >
      <span className="relative">
        <CharacterAvatar character={character} className={classNames.size} />
        {renderSortLabel(sortLabel)}
        {renderTopLabel(topLabel)}
        {renderBotLabel(botLabel)}
      </span>

      {hasName && (
        <span
          className={cx(
            'translate-y-xs-0 rounded-b-md',
            'text-size-xs truncate text-center leading-1',
            classNames.size,
            classNames.name,
          )}
        >
          <TextHighlight text={character.name} keyword={search} />
        </span>
      )}

      {children}
    </Card>
  )
}
