import { Button } from '@design-system'
import { defineMeta } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { GENSHIN_CHARACTERS_BY_ID, type GenshinCharacter } from '../../data'
import { useUserDataStore } from '../../state/use-user-data'
import { EMPTY_USER_DATA } from '../../state/utils'
import { CharactersModal, type CharactersModalProps, type CharactersModalSelection } from './characters-modal'

const meta: Meta = {
  title: 'App / Components / Characters Modal',
  ...defineMeta(CharactersModal, {
    props: {
      opened: false,
      title: 'Stellar Sandrone DPS',
      selection: {
        slots: [GENSHIN_CHARACTERS_BY_ID['sandrone'], null, GENSHIN_CHARACTERS_BY_ID['vodyanitsa'], null],
        index: 1,
      },
      className: '',
    },
    events: ['onSelect', 'onPickSlot', 'onSwapSlots', 'onClose'],
    clearDefaults: ['title', 'selection'],

    render: (props: CharactersModalProps) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [opened, setOpened] = useState(props.opened)
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [selection, setSelection] = useState<CharactersModalSelection | undefined>(props.selection)

      const handleSelect = (character: GenshinCharacter | null, slotIndex?: number) => {
        if (slotIndex !== undefined) {
          setSelection((state) => {
            if (!state) return undefined
            const slots = [...state.slots]
            slots[slotIndex] = character
            return { slots, index: slotIndex }
          })
        }
        props.onSelect?.(character, slotIndex)
      }

      const handlePickSlot = (slotIndex: number) => {
        setSelection((state) => (state ? { ...state, index: slotIndex } : undefined))
        props.onPickSlot?.(slotIndex)
      }

      const handleSwapSlots = (sourceIndex: number, targetIndex: number) => {
        setSelection((state) => {
          if (!state) return undefined
          const slots = [...state.slots]
          const sourceSlot = slots[sourceIndex]
          slots[sourceIndex] = slots[targetIndex]
          slots[targetIndex] = sourceSlot
          return { slots, index: targetIndex }
        })
        props.onSwapSlots?.(sourceIndex, targetIndex)
      }

      // eslint-disable-next-line react-hooks/rules-of-hooks
      useEffect(() => {
        setOpened(props.opened)
      }, [props.opened])

      // eslint-disable-next-line react-hooks/rules-of-hooks
      useEffect(() => {
        setSelection(props.selection)
      }, [props.selection])

      return (
        <>
          <Button variant="default" onClick={() => setOpened(true)}>
            Open modal
          </Button>

          <CharactersModal
            {...props}
            opened={opened}
            selection={selection}
            onSelect={handleSelect}
            onPickSlot={handlePickSlot}
            onSwapSlots={handleSwapSlots}
            onClose={() => {
              setOpened(false)
              props.onClose?.()
            }}
          />
        </>
      )
    },
  }),

  beforeEach: () => {
    useUserDataStore.setState({
      userData: {
        ...EMPTY_USER_DATA,
        genshin: {
          characters: {
            aino: { status: 'maxed', stats: { level: 80 } },
            albedo: { status: 'building', stats: { level: 56 } },
            alhaitham: { status: 'missing', stats: { level: 60 } },
            alyosha: { status: 'pulling', stats: { level: 90 } },
          },
        },
      },
    })
  },
}

const Default: StoryObj<typeof CharactersModal> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
