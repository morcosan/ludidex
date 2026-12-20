import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { parseUserInput } from '../../utils/various'
import { CardActions } from '../_shared/card-actions'
import { CardTemplate } from '../_shared/card-template'
import { NotesSection } from '../_shared/notes-section'
import { TagsSection } from '../_shared/tags-section'
import { TierListsSection } from '../_shared/tier-lists-section'
import { TeamDeleteModal } from './_modals/team-delete-modal'
import { BannerImage } from './_partials/banner-image'
import { MemberSelector } from './_partials/member-selector'
import { TeamName } from './_partials/team-name'
import { TeamNameIcon } from './_partials/team-name-icon'
import { TrialSections } from './_partials/trial-sections'
import { useDraft } from './_partials/use-draft'
import { type TeamDraft } from './_partials/use-draft-utils'
import { type GenshinTierLists, type TeamCardProps } from './_types'

export { type TeamCardProps }

export const TeamCard = (props: TeamCardProps) => {
  const { team, opened = true, unsaved = false, className, onClose, onDelete } = props
  const { t } = useTranslation()
  const { control, getValues, hasChanges, isEditing, handleClickDiscard, handleClickEdit, handleClickSave } =
    useDraft(props)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const getTeamName = () => parseUserInput(getValues('name'))
  const tierListRows: { name: keyof GenshinTierLists; label: string }[] = [
    { name: 'synergy', label: t('general.label.synergy') },
    { name: 'story', label: t('general.label.story') },
    { name: 'aesthetic', label: t('general.label.aesthetic') },
    { name: 'affinity', label: t('general.label.affinity') },
  ]

  useEffect(() => {
    if (!opened && isEditing) handleClickDiscard()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, isEditing])

  const handleClickClose = () => {
    if (isEditing) handleClickDiscard()
    onClose?.()
  }

  const handleClickDelete = () => {
    if (!team.charIds.length && !team.name) {
      onDelete?.(team)
    } else {
      setIsDeleteModalOpen(true)
    }
  }

  const handleConfirmDelete = () => {
    setIsDeleteModalOpen(false)
    onDelete?.(team)
  }

  return (
    <CardTemplate
      editing={isEditing}
      control={control}
      fieldNames={['rating'] satisfies (keyof TeamDraft)[]}
      banner={<BannerImage control={control} editing={isEditing} />}
      title={<TeamName team={team} control={control} editing={isEditing} />}
      titleIcon={<TeamNameIcon control={control} className="h-sm-3" />}
      actions={
        <CardActions
          editing={isEditing}
          hasChanges={hasChanges}
          onDiscard={handleClickDiscard}
          onClose={handleClickClose}
          onSave={handleClickSave}
          onEdit={handleClickEdit}
          onDelete={handleClickDelete}
        />
      }
      className={className}
      classNames={{ content: 'min-h-[1200px]' }}
    >
      {/* MEMBERS */}
      <MemberSelector editing={isEditing} control={control} team={team} getTeamName={getTeamName} />

      {/* TAGS */}
      <TagsSection editing={isEditing} control={control} tags={team.tags} />

      {/* NOTES */}
      <NotesSection editing={isEditing} control={control} notes={team.notes} />

      {/* TIER LISTS */}
      <TierListsSection editing={isEditing} control={control} rows={tierListRows} />

      {/* BOSSES & DOMAINS */}
      <TrialSections team={team} unsaved={unsaved} getTeamName={getTeamName} />

      {/* DELETE */}
      <TeamDeleteModal
        key="team-delete-modal"
        opened={isDeleteModalOpen}
        team={team}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </CardTemplate>
  )
}
