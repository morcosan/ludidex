import { Image } from '@design-system'
import { GlobeIcon } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { CardActions } from '../_shared/card-actions'
import { CardSection } from '../_shared/card-section'
import { CardTemplate } from '../_shared/card-template'
import { CharacterTrait } from '../_shared/character-trait'
import { NotesSection } from '../_shared/notes-section'
import { TrialRow } from './_partials/trial-row'
import { useDraft } from './_partials/use-draft'
import { type DomainDraft } from './_partials/use-draft-utils'
import { type DomainCardProps } from './_types'

export { type DomainCardProps } from './_types'

export const DomainCard = (props: DomainCardProps) => {
  const { domain, opened = true, className, onClose } = props
  const { t } = useTranslation()
  const { getDomainImages, getNationIcons } = useUserAssetsStore()
  const nationIcons = getNationIcons()
  const { control, hasChanges, isEditing, handleClickDiscard, handleClickEdit, handleClickSave } = useDraft(props)

  const handleClickClose = () => {
    if (isEditing) handleClickDiscard()
    onClose?.()
  }

  useEffect(() => {
    if (!opened && isEditing) handleClickDiscard()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, isEditing])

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
          hasChanges={hasChanges}
          onDiscard={handleClickDiscard}
          onClose={handleClickClose}
          onSave={handleClickSave}
          onEdit={handleClickEdit}
        />
      }
      className={className}
      classNames={{ content: 'min-h-[1200px]' }}
    >
      {/* TRAITS */}
      <CharacterTrait
        label={t(`genshin.nation.${domain.nation}`)}
        iconSrcs={nationIcons[domain.nation]}
        icon={
          domain.nation === 'other' ? (
            <GlobeIcon aria-hidden className="h-xs-7 w-xs-7 text-color-text-subtle" />
          ) : undefined
        }
        classNames={{ icon: 'brightness-40', label: 'text-color-text-subtle' }}
      />

      {/* THOUGHTS */}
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
        classNames={{ label: 'min-w-0 flex-1 p-0!' }}
      />
    </CardTemplate>
  )
}
