import { DragDropProvider, type DragEndEvent } from '@dnd-kit/react'
import { useTranslation } from 'react-i18next'
import { type GenshinCharacter } from '../../../data'
import { useUserDataStore } from '../../../state/use-user-data'
import { DND_NO_ANIM_PLUGIN, DND_SENSORS } from '../../../utils/various'
import { CharacterAvatar } from '../../character-avatar/character-avatar'
import { CharacterSlot, type SlotDragData } from './character-slot'

export interface CharacterModalSelection {
  slots: (GenshinCharacter | null)[]
  index: number
}

interface SelectionSlotsProps extends ReactProps {
  selection: CharacterModalSelection
  onPickSlot?: (slotIndex: number) => void
  onClearSlot?: (slotIndex: number) => void
  onSwapSlots?: (sourceIndex: number, targetIndex: number) => void
}

export const SelectionSlots = (props: SelectionSlotsProps) => {
  const { selection, className, onPickSlot, onClearSlot, onSwapSlots } = props
  const { t } = useTranslation()
  const userChars = useUserDataStore((state) => state.userData?.genshin?.characters)

  const isSlotSelected = (slotIndex: number) => selection.index === slotIndex
  const getSlotTooltip = (char: GenshinCharacter | null, slotIndex: number) => {
    return t('genshin.format.memberSlot', {
      count: slotIndex + 1,
      ordinal: true,
      value: char?.name ?? t('general.label.empty'),
    })
  }

  const onClickSlot = (slotIndex: number) => {
    onPickSlot?.(slotIndex)
    onClearSlot?.(slotIndex)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { source, target } = event.operation
    if (event.canceled || !source || !target) return

    const { value: sourceIndex } = source.data as SlotDragData
    const { value: targetIndex } = target.data as SlotDragData
    if (sourceIndex === undefined) return

    if (targetIndex !== undefined && sourceIndex !== targetIndex) {
      onSwapSlots?.(sourceIndex, targetIndex)
    } else {
      onPickSlot?.(sourceIndex)
    }
  }

  return (
    <DragDropProvider sensors={DND_SENSORS} plugins={DND_NO_ANIM_PLUGIN} onDragEnd={handleDragEnd}>
      <ul className={cx('mt-xs-3 max-w-character-card gap-xs-4 flex justify-between', className)}>
        {selection.slots.map((slot, index) => (
          <li key={index}>
            <CharacterSlot
              index={index}
              avatar={
                slot && <CharacterAvatar character={{ ...slot, ...userChars?.[slot.id] }} className="size-full" />
              }
              selected={isSlotSelected(index)}
              tooltip={getSlotTooltip(slot, index)}
              onClick={() => onClickSlot(index)}
            />
          </li>
        ))}
      </ul>
    </DragDropProvider>
  )
}
