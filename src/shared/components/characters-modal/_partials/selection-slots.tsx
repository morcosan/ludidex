import { Feedback } from '@dnd-kit/dom'
import { DragDropProvider, type DragEndEvent, KeyboardSensor, PointerSensor } from '@dnd-kit/react'
import { useTranslation } from 'react-i18next'
import { type GenshinCharacter } from '../../../data'
import { useUserDataStore } from '../../../state/use-user-data'
import { CharacterAvatar } from '../../character-avatar/character-avatar'
import { CharacterSlot, type SlotDragData } from './character-slot'

export interface CharactersModalSelection {
  slots: (GenshinCharacter | null)[]
  index: number
}

interface SelectionSlotsProps {
  selection: CharactersModalSelection
  onPickSlot?: (slotIndex: number) => void
  onClearSlot?: (slotIndex: number) => void
  onSwapSlots?: (sourceIndex: number, targetIndex: number) => void
}

export const SelectionSlots = (props: SelectionSlotsProps) => {
  const { selection, onPickSlot, onClearSlot, onSwapSlots } = props
  const { t } = useTranslation()
  const characters = useUserDataStore((state) => state.userData?.genshin?.characters)

  const isSlotSelected = (slotIndex: number) => selection.index === slotIndex
  const getCharStatus = (char: GenshinCharacter) => characters?.[char.id]?.status
  const getSlotTooltip = (char: GenshinCharacter | null, slotIndex: number) => {
    return t('game.format.memberSlot', {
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
    <DragDropProvider
      sensors={[PointerSensor.configure({ preventActivation: () => false }), KeyboardSensor]} // Allow drag inside buttons
      plugins={(defaults) => [...defaults, Feedback.configure({ dropAnimation: null })]} // Disable drop animation
      onDragEnd={handleDragEnd}
    >
      <ul className="mt-xs-3 pr-xs-3 flex justify-between">
        {selection.slots.map((slot, index) => (
          <li key={index}>
            <CharacterSlot
              index={index}
              avatar={slot && <CharacterAvatar character={slot} status={getCharStatus(slot)} className="size-full" />}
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
