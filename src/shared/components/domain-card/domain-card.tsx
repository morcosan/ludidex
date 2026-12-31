import { Image } from '@design-system'
import { faBook, faDice, faDragon, faFeatherPointed, faHammer } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useImperativeHandle } from 'react'
import { useTranslation } from 'react-i18next'
import { type GenshinDomainType } from '../../data'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { CardActions } from '../_shared/card-actions'
import { CardSection } from '../_shared/card-section'
import { CardTemplate } from '../_shared/card-template'
import { NotesSection } from '../_shared/notes-section'
import { IconLabel } from '../icon-label/icon-label'
import { NationLabel } from '../nation-label/nation-label'
import { UnsavedModal } from '../unsaved-modal/unsaved-modal'
import { TrialRow } from './_partials/trial-row'
import { useDraft, type DomainDraft } from './_partials/use-draft'
import { type DomainCardProps } from './_types'

export { type DomainCardHandle, type DomainCardProps } from './_types'

export const DomainCard = (props: DomainCardProps) => {
  const { domain, mobile, className } = props
  const { t } = useTranslation()
  const { getDomainImages } = useUserAssetsStore()
  const {
    control,
    formState,
    isUnsavedModalOpen,
    isEditing,
    unsavedChanges,
    attemptClose,
    handleCancelDiscard,
    handleClickDiscard,
    handleClickEdit,
    handleClickSave,
    handleConfirmDiscard,
    handleConfirmSave,
  } = useDraft(props)
  const domainTypeIcons: FontIcons<GenshinDomainType> = {
    trounce: faDragon,
    blessing: faFeatherPointed,
    forgery: faHammer,
    mastery: faBook,
    onetime: faDice,
  }
  const domainTypeIcon = domainTypeIcons[domain.type]
  const domainTypeLabel = t('genshin.format.domainType', { type: t(`genshin.domain.${domain.type}`) })
  const domainSubtitle = [domainTypeLabel, t(`genshin.nation.${domain.nation}`)].join(', ')

  useImperativeHandle(props.ref, () => ({ attemptClose }))

  return (
    <CardTemplate
      editing={isEditing}
      control={control}
      fieldNames={['rating'] satisfies (keyof DomainDraft)[]}
      banner={
        <div className="bg-color-bg-skeleton relative flex aspect-2/1 overflow-hidden rounded-md">
          <Image
            srcs={getDomainImages(domain.id)}
            className={cx(
              'relative size-full object-cover',
              !isEditing && 'duration-sm transition-transform ease-in hover:scale-110',
            )}
          />
        </div>
      }
      title={<h3>{domain.name}</h3>}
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
          label={domainTypeLabel}
          icon={<FontAwesomeIcon icon={domainTypeIcon} aria-hidden className="text-size-sm text-color-text-subtle" />}
        />
        <NationLabel nation={domain.nation} />
      </div>

      {/* NOTES */}
      <NotesSection editing={isEditing} control={control} notes={domain.notes} />

      {/* TRIALS */}
      <CardSection
        title={t('genshin.label.trials')}
        items={domain.trials.map((trial) => ({
          key: trial.id,
          label: <TrialRow trial={trial} />,
          value: '',
        }))}
        className="mt-xs-5"
        classNames={{ label: 'h-unset! leading-unset! p-0!' }}
      />

      {/* DISCARD */}
      <UnsavedModal
        opened={isUnsavedModalOpen}
        owner={{
          avatar: (
            <span className="bg-color-bg-skeleton flex aspect-3/2 h-full overflow-hidden rounded-md">
              <Image srcs={getDomainImages(domain.id)} className="size-full object-cover" />
            </span>
          ),
          title: domain.name,
          subtitle: domainSubtitle,
        }}
        changes={unsavedChanges}
        onCancel={handleCancelDiscard}
        onDiscard={handleConfirmDiscard}
        onSave={handleConfirmSave}
      />
    </CardTemplate>
  )
}
