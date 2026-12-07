import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { type CharacterCardProps } from '../_types'
import { useDraftUtils, type CharacterDraft } from './use-draft-utils'

export const useDraft = (props: CharacterCardProps) => {
  const { character, onSave } = props
  const { createDraft, buildCharacter } = useDraftUtils()
  const [isEditing, setIsEditing] = useState(false)
  const { control, formState, handleSubmit, reset } = useForm<CharacterDraft>({
    defaultValues: createDraft(character),
  })
  const hasChanges = formState.isDirty

  const handleClickEdit = () => {
    reset(createDraft(character))
    setIsEditing(true)
  }

  const handleClickDiscard = () => {
    setIsEditing(false)
    reset(createDraft(character))
  }

  const handleClickSave = handleSubmit((values) => {
    setIsEditing(false)
    if (!hasChanges) return
    onSave?.(buildCharacter(values, character))
  })

  useEffect(() => {
    setIsEditing(false)
    reset(createDraft(character))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character])

  return {
    control,
    hasChanges,
    isEditing,
    handleClickDiscard,
    handleClickEdit,
    handleClickSave,
  }
}
