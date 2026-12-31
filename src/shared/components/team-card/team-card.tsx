import { useImperativeHandle, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GENSHIN_CHARACTERS_BY_ID, type GenshinCharacter } from '../../data'
import { parseUserInput } from '../../utils/various'
import { CardActions } from '../_shared/card-actions'
import { CardTemplate } from '../_shared/card-template'
import { NotesSection } from '../_shared/notes-section'
import { TagsSection } from '../_shared/tags-section'
import { TeamAvatar } from '../_shared/team-avatar'
import { TierListsSection } from '../_shared/tier-lists-section'
import { UnsavedModal } from '../unsaved-modal/unsaved-modal'
import { TeamDeleteModal } from './_modals/team-delete-modal'
import { BannerImage } from './_partials/banner-image'
import { MemberSelector } from './_partials/member-selector'
import { TeamName } from './_partials/team-name'
import { TeamNameIcon } from './_partials/team-name-icon'
import { TrialSections } from './_partials/trial-sections'
import { useDraft, type TeamDraft } from './_partials/use-draft'
import { type TeamCardHandle, type TeamCardProps } from './_types'

export { type TeamCardHandle, type TeamCardProps }

export const TeamCard = (props: TeamCardProps) => {
  const { team, mobile, unsaved = false, className, onDelete } = props
  const { t } = useTranslation()
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const {
    control,
    formState,
    isEditing,
    isUnsavedModalOpen,
    tierListRows,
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
  } = useDraft(props)
  const getTeamName = () => parseUserInput(getValues('name'))
  const draftName = parseUserInput(unsavedDraft?.name ?? '')
  const draftMembers = (unsavedDraft?.charIds ?? [])
    .map((id) => (id ? GENSHIN_CHARACTERS_BY_ID[id] : undefined))
    .filter((char): char is GenshinCharacter => Boolean(char))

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

  useImperativeHandle(props.ref, () => ({ attemptClose }))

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
          mobile={mobile}
          hasChanges={formState.isDirty}
          onDiscard={handleClickDiscard}
          onClose={attemptClose}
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

      {/* DISCARD */}
      <UnsavedModal
        opened={isUnsavedModalOpen}
        owner={{
          avatar: <TeamAvatar members={draftMembers} className="h-full" />,
          title: draftName || t('genshin.label.newTeam'),
          subtitle: t('genshin.label.team'),
        }}
        changes={unsavedChanges}
        onCancel={handleCancelDiscard}
        onDiscard={handleConfirmDiscard}
        onSave={handleConfirmSave}
      />
    </CardTemplate>
  )
}
