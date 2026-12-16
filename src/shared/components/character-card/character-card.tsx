import { TextField } from '@design-system'
import { useEffect } from 'react'
import { Controller } from 'react-hook-form'
import { CardActions } from '../_shared/card-actions'
import { CardSection, type SectionItem } from '../_shared/card-section'
import { CardTemplate } from '../_shared/card-template'
import { NotesSection } from '../_shared/notes-section'
import { TagsSection } from '../_shared/tags-section'
import { TierListsSection } from '../_shared/tier-lists-section'
import { CharacterAvatar } from '../character-avatar/character-avatar'
import { ElementLabel } from '../element-label/element-label'
import { NationLabel } from '../nation-label/nation-label'
import { WeaponLabel } from '../weapon-label/weapon-label'
import { BannerImage } from './_partials/banner-image'
import { useDataRows } from './_partials/use-data-rows'
import { useDraft } from './_partials/use-draft'
import { type CharacterDraft } from './_partials/use-draft-utils'
import { type CharacterCardProps, type DataFieldName } from './_types'

export { type CharacterCardProps }

export const CharacterCard = (props: CharacterCardProps) => {
  const { character, opened = true, className, onClose } = props
  const { dataSections, tierListRows } = useDataRows(props)
  const { control, hasChanges, isEditing, handleClickDiscard, handleClickEdit, handleClickSave } = useDraft(props)

  useEffect(() => {
    if (!opened && isEditing) handleClickDiscard()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, isEditing])

  const handleClickClose = () => {
    if (isEditing) handleClickDiscard()
    onClose?.()
  }

  return (
    <CardTemplate
      editing={isEditing}
      control={control}
      fieldNames={['rating', 'status'] satisfies (keyof CharacterDraft)[]}
      banner={<BannerImage character={character} editing={isEditing} />}
      title={
        <div className="leading-sm">
          <h3>{character.name}</h3>
          <div className="text-size-xs text-color-text-subtle pb-xs-0 truncate px-px leading-1">
            {character.fullName}
          </div>
        </div>
      }
      titleIcon={<CharacterAvatar character={character} className="size-sm-3" />}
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
    >
      {/* TRAITS */}
      <div className="gap-x-xs-5 gap-y-xs-2 mt-xs-3 flex flex-wrap items-center justify-between">
        <ElementLabel element={character.element} />
        <WeaponLabel weapon={character.weapon} />
        <NationLabel nation={character.nation} />
      </div>

      {/* TAGS */}
      <TagsSection editing={isEditing} control={control} tags={character.tags} />

      {/* NOTES */}
      <NotesSection editing={isEditing} control={control} notes={character.notes} />

      {/* TIER LISTS */}
      <TierListsSection editing={isEditing} control={control} rows={tierListRows} />

      {/* STATS */}
      {dataSections.map(({ label: sectionLabel, rows, path, mono }) => (
        <CardSection
          key={sectionLabel}
          title={sectionLabel}
          items={rows.map(({ name, label, value, percent, format }): SectionItem => ({
            key: name ?? label,
            label,
            value:
              isEditing && path && name ? (
                <Controller
                  control={control}
                  name={`${path}.${name}` as DataFieldName}
                  render={({ field: statField }) => (
                    <TextField
                      id={`character-card-${path}-${name}`}
                      size="xs"
                      value={statField.value ?? undefined}
                      prefix={
                        format && (
                          <span className="text-size-xs text-color-text-placeholder ml-xs-2 w-xs-6">{format('')}</span>
                        )
                      }
                      suffix={percent && <span className="text-size-xs text-color-text-placeholder mr-xs-2">%</span>}
                      className="w-md-1"
                      classNames={{ input: 'font-family-mono' }}
                      onChange={statField.onChange}
                    />
                  )}
                />
              ) : (
                <span className="font-weight-md pr-xs-0">
                  <span className={cx(mono && value !== '--' && 'font-family-mono')}>{value}</span>
                  {percent && value !== '--' && <span className="ml-px">%</span>}
                </span>
              ),
          }))}
        />
      ))}
    </CardTemplate>
  )
}
