import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { type BossCardProps } from '../_types'
import { type BossDraft, useDraftUtils } from './use-draft-utils'

export const useDraft = (props: BossCardProps) => {
  const { boss, onSave } = props
  const { createDraft, buildBoss } = useDraftUtils()
  const [isEditing, setIsEditing] = useState(false)
  const { control, formState, handleSubmit, reset } = useForm<BossDraft>({ defaultValues: createDraft(boss) })
  const hasChanges = formState.isDirty

  const handleClickEdit = () => {
    reset(createDraft(boss))
    setIsEditing(true)
  }

  const handleClickDiscard = () => {
    setIsEditing(false)
    reset(createDraft(boss))
  }

  const handleClickSave = handleSubmit((values) => {
    setIsEditing(false)
    if (!hasChanges) return
    onSave?.(buildBoss(values, boss))
  })

  useEffect(() => {
    setIsEditing(false)
    reset(createDraft(boss))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boss])

  return {
    control,
    hasChanges,
    isEditing,
    handleClickDiscard,
    handleClickEdit,
    handleClickSave,
  }
}
