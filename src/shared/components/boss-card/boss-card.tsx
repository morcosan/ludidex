import { Image } from '@design-system'
import { faSnowflake } from '@fortawesome/free-regular-svg-icons'
import { faDragon, faSkullCrossbones } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useImperativeHandle } from 'react'
import { useTranslation } from 'react-i18next'
import { type GenshinBossType } from '../../data'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { getBossSubtitle } from '../../utils/genshin-utils'
import { CardActions } from '../_shared/card-actions'
import { CardTemplate } from '../_shared/card-template'
import { NotesSection } from '../_shared/notes-section'
import { IconLabel } from '../icon-label/icon-label'
import { NationLabel } from '../nation-label/nation-label'
import { UnsavedModal } from '../unsaved-modal/unsaved-modal'
import { DetailsSection } from './_partials/details-section'
import { useDraft, type BossDraft } from './_partials/use-draft'
import { type BossCardProps } from './_types'

export { type BossCardHandle, type BossCardProps } from './_types'

export const BossCard = (props: BossCardProps) => {
  const { boss, mobile, className } = props
  const { t } = useTranslation()
  const { getBossImages } = useUserAssetsStore()
  const {
    control,
    formState,
    isEditing,
    isUnsavedModalOpen,
    unsavedChanges,
    attemptClose,
    handleCancelDiscard,
    handleClickDiscard,
    handleClickEdit,
    handleClickSave,
    handleConfirmDiscard,
    handleConfirmSave,
  } = useDraft(props)
  const bossTypeIcons: FontIcons<GenshinBossType> = {
    normal: faDragon,
    legend: faSkullCrossbones,
    special: faSnowflake,
  }
  const bossTypeIcon = bossTypeIcons[boss.type]

  useImperativeHandle(props.ref, () => ({ attemptClose }))

  return (
    <CardTemplate
      editing={isEditing}
      control={control}
      fieldNames={['rating'] satisfies (keyof BossDraft)[]}
      banner={
        <div className="bg-color-blue-16 relative flex aspect-5/4 justify-center overflow-hidden rounded-md">
          <Image
            srcs={getBossImages(boss.id)}
            className={cx(
              'relative h-full object-cover',
              !isEditing && 'duration-sm transition-transform ease-in hover:scale-110',
            )}
          />
        </div>
      }
      title={
        <div className="leading-sm">
          <h3>{boss.name}</h3>
          <div className="text-size-xs text-color-text-subtle pb-xs-0 px-px">
            {boss.fullNames.map((fullName) => (
              <div key={fullName} className="truncate">
                {fullName}
              </div>
            ))}
          </div>
        </div>
      }
      actions={
        <CardActions
          editing={isEditing}
          mobile={mobile}
          hasChanges={formState.isDirty}
          onDiscard={handleClickDiscard}
          onClose={attemptClose}
          onSave={handleClickSave}
          onEdit={handleClickEdit}
        />
      }
      className={className}
      classNames={{ content: 'min-h-[1000px]' }}
    >
      {/* TRAITS */}
      <div className="gap-x-sm-3 gap-y-xs-2 flex flex-wrap items-center">
        <IconLabel
          label={t(`genshin.bossType.${boss.type}`)}
          icon={<FontAwesomeIcon icon={bossTypeIcon} aria-hidden className="text-size-sm text-color-text-subtle" />}
        />
        <NationLabel nation={boss.nation} />
      </div>

      {/* NOTES */}
      <NotesSection editing={isEditing} control={control} notes={boss.notes} />

      {/* DETAILS */}
      <DetailsSection boss={boss} />

      {/* DISCARD */}
      <UnsavedModal
        opened={isUnsavedModalOpen}
        owner={{
          avatar: (
            <span className="bg-color-blue-16 flex aspect-square h-full justify-center overflow-hidden rounded-md">
              <Image srcs={getBossImages(boss.id)} className="h-full object-cover" />
            </span>
          ),
          title: boss.name,
          subtitle: getBossSubtitle(boss),
        }}
        changes={unsavedChanges}
        onCancel={handleCancelDiscard}
        onDiscard={handleConfirmDiscard}
        onSave={handleConfirmSave}
      />
    </CardTemplate>
  )
}
