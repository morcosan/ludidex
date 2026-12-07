import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { type DomainCardProps } from '../_types'
import { type DomainDraft, useDraftUtils } from './use-draft-utils'

export const useDraft = (props: DomainCardProps) => {
  const { domain, onSave } = props
  const { createDraft, buildDomain } = useDraftUtils()
  const [isEditing, setIsEditing] = useState(false)
  const { control, formState, handleSubmit, reset } = useForm<DomainDraft>({ defaultValues: createDraft(domain) })
  const hasChanges = formState.isDirty

  const handleClickEdit = () => {
    reset(createDraft(domain))
    setIsEditing(true)
  }

  const handleClickDiscard = () => {
    setIsEditing(false)
    reset(createDraft(domain))
  }

  const handleClickSave = handleSubmit((values) => {
    setIsEditing(false)
    if (!hasChanges) return
    onSave?.(buildDomain(values, domain))
  })

  useEffect(() => {
    setIsEditing(false)
    reset(createDraft(domain))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [domain])

  return {
    control,
    hasChanges,
    isEditing,
    handleClickDiscard,
    handleClickEdit,
    handleClickSave,
  }
}
