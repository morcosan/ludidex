import { useEffect, useState } from 'react'
import { useForm, type DefaultValues, type FieldValues } from 'react-hook-form'
import { type UnsavedChange } from '../unsaved-modal/unsaved-modal'

interface UseCardDraftOptions<TData, TDraft extends FieldValues> {
  // In react-hook-form, undefined = default value, null = empty value
  // TData must use only null for empty values
  data: TData
  resetKey: unknown
  opened?: boolean
  editing?: boolean
  createDraft: (data: TData) => TDraft & DefaultValues<TDraft>
  buildUserData: (draft: TDraft, data: TData) => TData
  formatChanges: (initial: TDraft, updated: TDraft) => UnsavedChange[]
  onClose?: () => void
  onSave?: (data: TData) => void
}

export const useCardDraft = <TData, TDraft extends FieldValues>(props: UseCardDraftOptions<TData, TDraft>) => {
  const { data, resetKey, opened, editing, createDraft, buildUserData, formatChanges, onClose, onSave } = props
  const [isEditing, setIsEditing] = useState(Boolean(editing))
  const [isUnsavedModalOpen, setIsUnsavedModalOpen] = useState(false)
  const [unsavedChanges, setUnsavedChanges] = useState<UnsavedChange[]>([])
  const [unsavedDraft, setUnsavedDraft] = useState<TDraft | null>(null)
  const { control, formState, getValues, handleSubmit, reset } = useForm<TDraft, any, TDraft>({
    defaultValues: createDraft(data),
    mode: 'onTouched',
  })

  const handleClickEdit = () => {
    reset(createDraft(data))
    setIsEditing(true)
  }

  const handleClickDiscard = () => {
    setIsEditing(false)
    reset(createDraft(data))
  }

  const handleClickSave = handleSubmit((values) => {
    setIsEditing(false)
    reset(values)
    if (formState.isDirty) onSave?.(buildUserData(values, data))
  })

  const attemptClose = () => {
    if (formState.isDirty) {
      setUnsavedChanges(formatChanges(formState.defaultValues as TDraft, getValues(undefined, { dirtyFields: true })))
      setUnsavedDraft(getValues())
      setIsUnsavedModalOpen(true)
      return false
    }
    onClose?.()
    return true
  }

  const handleConfirmDiscard = () => {
    setIsUnsavedModalOpen(false)
    handleClickDiscard()
  }

  const handleConfirmSave = () => {
    setIsUnsavedModalOpen(false)
    handleClickSave()
  }

  const handleCancelDiscard = () => setIsUnsavedModalOpen(false)

  useEffect(() => {
    setIsEditing(Boolean(editing))
    reset(createDraft(data))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey])

  useEffect(() => {
    if (!opened && isEditing) handleClickDiscard()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, isEditing])

  return {
    control,
    formState,
    isEditing,
    isUnsavedModalOpen,
    unsavedChanges,
    unsavedDraft,
    attemptClose,
    getValues,
    handleCancelDiscard,
    handleClickDiscard,
    handleClickEdit,
    handleClickSave,
    handleConfirmDiscard,
    handleConfirmSave,
  }
}
