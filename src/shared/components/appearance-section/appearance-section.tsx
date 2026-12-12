import { SelectField, type SelectOption } from '@design-system'
import { useTranslation } from 'react-i18next'
import { type CharacterLabelKey, type CharacterSorting, type ItemSize } from '../../state/types'
import { useUserLocalPrefsStore } from '../../state/use-user-local-prefs'
import { PageSection } from '../page-section/page-section'

export interface AppearanceSectionProps extends ReactProps {
  type: 'characters' | 'teams' | 'domains' | 'bosses'
}

export const AppearanceSection = (props: AppearanceSectionProps) => {
  const { type, className } = props
  const { t } = useTranslation()
  const userSettings = useUserLocalPrefsStore((state) => state.userSettings)
  const updateUserSettings = useUserLocalPrefsStore((state) => state.updateUserSettings)

  const itemSizeOptions: SelectOption<ItemSize>[] = [
    { value: 'sm', label: t('general.label.small') },
    { value: 'md', label: t('general.label.medium') },
    { value: 'lg', label: t('general.label.large') },
  ]

  const charSortingOptions: SelectOption<CharacterSorting>[] = [
    { value: 'name', label: t('general.label.name') },
    { value: 'level', label: t('general.label.level') },
    { value: 'const', label: t('genshin.label.constellation') },
    { value: 'rating', label: t('general.label.rating') },
    { value: 'status', label: t('general.label.status') },
  ]

  const charLabelOptions: SelectOption<CharacterLabelKey | ''>[] = [
    { value: '', label: '--' },
    { value: 'rating', label: t('general.label.rating') },
    { value: 'status', label: t('general.label.status') },
    { value: 'level', label: t('general.label.level') },
    { value: 'const', label: t('genshin.label.constellation') },
    { value: 'hp', label: t('genshin.stats.hp') },
    { value: 'atk', label: t('genshin.stats.atk') },
    { value: 'def', label: t('genshin.stats.def') },
    { value: 'em', label: t('genshin.stats.em') },
    { value: 'er', label: t('genshin.stats.er') },
    { value: 'critRate', label: t('genshin.stats.critRate') },
    { value: 'critDmg', label: t('genshin.stats.critDmg') },
  ]

  const rowClass = cx('gap-xs-2 flex items-center justify-between')
  const fieldClass = cx('w-md-8')
  const fieldClassNames = { option: 'text-size-xs!' }

  if (type === 'domains' || type === 'bosses') return null
  return (
    <PageSection title={t('general.label.appearance')} className={className} classNames={{ body: 'gap-xs-3' }}>
      {type === 'characters' && (
        <>
          <div className={rowClass}>
            <span className="text-size-sm">{t('general.label.sorting')}</span>
            <SelectField
              id="char-sorting"
              value={userSettings.charSorting}
              options={charSortingOptions}
              size="xs"
              className={fieldClass}
              classNames={fieldClassNames}
              onChange={(value) => value && updateUserSettings({ charSorting: value as CharacterSorting })}
            />
          </div>
          <div className={rowClass}>
            <span className="text-size-sm">{t('general.label.labelOnTop')}</span>
            <SelectField
              id="char-label-top"
              value={userSettings.charLabelTop ?? ''}
              options={charLabelOptions}
              size="xs"
              clearable={Boolean(userSettings.charLabelTop)}
              className={fieldClass}
              classNames={fieldClassNames}
              onChange={(value) => updateUserSettings({ charLabelTop: value ? (value as CharacterLabelKey) : null })}
            />
          </div>
          <div className={rowClass}>
            <span className="text-size-sm">{t('general.label.labelOnBottom')}</span>
            <SelectField
              id="char-label-bottom"
              value={userSettings.charLabelBottom ?? ''}
              options={charLabelOptions}
              size="xs"
              clearable={Boolean(userSettings.charLabelBottom)}
              className={fieldClass}
              classNames={fieldClassNames}
              onChange={(value) => updateUserSettings({ charLabelBottom: value ? (value as CharacterLabelKey) : null })}
            />
          </div>
          <div className={rowClass}>
            <span className="text-size-sm">{t('general.label.itemSize')}</span>
            <SelectField
              id="item-size"
              value={userSettings.charItemSize}
              options={itemSizeOptions}
              size="xs"
              className={fieldClass}
              classNames={fieldClassNames}
              onChange={(value) => value && updateUserSettings({ charItemSize: value as ItemSize })}
            />
          </div>
        </>
      )}

      {type === 'teams' && (
        <>
          <div className={rowClass}>
            <span className="text-size-sm">{t('general.label.itemSize')}</span>
            <SelectField
              id="item-size"
              value={userSettings.teamItemSize}
              options={itemSizeOptions}
              size="xs"
              className={fieldClass}
              classNames={fieldClassNames}
              onChange={(value) => value && updateUserSettings({ teamItemSize: value as ItemSize })}
            />
          </div>
        </>
      )}
    </PageSection>
  )
}
