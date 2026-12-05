import { Card, TextHighlight } from '@design-system'
import { useDraggable } from '@dnd-kit/react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { GENSHIN_CHARACTERS_BY_ID, type GenshinCharacter } from '../../data'
import { type GenshinTeam } from '../../state/types'
import { CharacterAvatar } from '../character-avatar/character-avatar'

interface ClassNames {
  size: string
  list: string
  label: string
}

export interface TeamItemProps extends ReactProps {
  team: GenshinTeam
  size?: 'sm' | 'md' | 'lg'
  selected?: boolean
  draggable?: boolean
  labelTop?: string | null
  search?: string
  className?: string
  onClick?: (team: GenshinTeam) => void
  onDrag?: (team: GenshinTeam | null) => void
}

export const TeamItem = (props: TeamItemProps) => {
  const { team, size = 'md', selected, draggable, labelTop, search, className, onClick, onDrag } = props
  const { t } = useTranslation()
  const { ref, isDragging } = useDraggable<ReactDragData<GenshinTeam>>({
    id: team.id,
    data: { value: team },
    disabled: !draggable,
  })

  useEffect(() => {
    onDrag?.(isDragging ? team : null)
  }, [isDragging, onDrag, team])

  const classNames = ((): ClassNames => {
    if (size === 'sm') return { size: 'w-lg-1', list: 'gap-xs-0 p-xs-0', label: 'py-xs-0' }
    if (size === 'md') return { size: 'w-lg-2', list: 'gap-xs-1 p-xs-1', label: 'py-xs-0' }
    if (size === 'lg') return { size: 'w-lg-4', list: 'gap-xs-1 p-xs-1', label: 'py-xs-1' }
    return { size: '', list: '', label: '' }
  })()

  const characters = team.charIds
    .map((id) => GENSHIN_CHARACTERS_BY_ID[id])
    .filter((character): character is GenshinCharacter => Boolean(character))

  return (
    <Card
      ref={ref}
      state={selected ? 'selected' : 'active'}
      className={cx(classNames.size, className, isDragging && 'cursor-grab!')}
      classNames={{ surface: 'p-xs-0!', content: 'flex w-full flex-col' }}
      data-team-item
      onClick={() => onClick?.(team)}
    >
      <span className={cx('bg-color-grey-3 flex flex-col rounded-sm')}>
        {labelTop && (
          <span
            className={cx(
              'px-xs-1 py-xs-0 mt-xs-0 ml-xs-0 w-fit max-w-full',
              'bg-color-white-alpha-15 rounded-xs',
              'text-size-xxs font-weight-md truncate leading-1',
            )}
          >
            {labelTop}
          </span>
        )}

        <span className={cx('flex', classNames.list)}>
          {Array.from({ length: 4 }, (_, index) => {
            const character = characters[index]
            return character ? (
              <CharacterAvatar key={character.id} character={character} className="w-1/4" />
            ) : (
              <div key={`empty-${index}`} className="aspect-square w-1/4" />
            )
          })}
        </span>
      </span>

      <span
        className={cx(
          'translate-y-xs-0 min-h-lh rounded-b-md',
          'text-size-xs truncate text-center leading-1',
          classNames.label,
        )}
      >
        {team.name ? (
          <TextHighlight text={team.name} keyword={search} />
        ) : (
          <span className="text-color-text-placeholder">{t('general.label.newTeam')}</span>
        )}
      </span>
    </Card>
  )
}
