import { Image, TextHighlight } from '@design-system'
import { CalendarDaysIcon } from 'lucide-react'
import { type Control } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { GENSHIN_DOMAINS, getTrialName, getTrialNames } from '../../../data'
import { type DomainTrialData } from '../../../state/types'
import { useUserAssetsStore } from '../../../state/use-user-assets'
import { useEnemyElements } from '../../_shared/use-enemy-elements'
import { ElementLabel } from '../../element-label/element-label'
import { GhostlyItem } from '../../ghostly-item/ghostly-item'
import { ItemTemplate } from './item-template'

export interface TrialItemProps extends ReactProps {
  trial: DomainTrialData
  control: Control<Record<string, string>>
  editing?: boolean
  search?: string
  onTimeout?: () => void
}

export const DomainTrialItem = (props: TrialItemProps) => {
  const { trial, editing, control, search, className, onTimeout } = props
  const { t } = useTranslation()
  const { getDomainImages } = useUserAssetsStore()
  const { enemyLabelProps } = useEnemyElements(trial.enemy)
  const domain = GENSHIN_DOMAINS.find((item) => item.id === trial.domainId)
  const trialName = getTrialName(trial)
  const trialNames = getTrialNames(trial)
  const numeral = trialName.match(/\s+([IVXLCDM]+|\d+)$/i)?.[1]

  const item = (
    <ItemTemplate
      id={trial.id}
      time={trial.time}
      control={control}
      editing={editing}
      banner={
        <span className="bg-color-grey-4 size-md-1 relative aspect-square overflow-hidden rounded-md">
          <Image srcs={getDomainImages(domain?.id || '')} className="size-full object-cover" />
          {numeral && (
            <span className="text-size-xl text-color-white flex-center font-weight-md absolute inset-0 text-shadow-md">
              {numeral}
            </span>
          )}
        </span>
      }
      title={
        <>
          <TextHighlight text={trialName} keyword={search} />
          {trialNames.length > 1 && (
            <span title={t('genshin.notice.nameChangesDaily')}>
              <CalendarDaysIcon strokeWidth={1.5} aria-hidden className="ml-xs-3 size-xs-6 text-color-text-subtle" />
            </span>
          )}
        </>
      }
      subtitle={<TextHighlight text={domain?.name || ''} keyword={search} />}
      details={
        <>
          <span className="font-weight-md">{trial.enemy.count}x</span>
          {enemyLabelProps.map(({ key, ...labelProps }) => (
            <ElementLabel key={key} size="xs" {...labelProps} />
          ))}
        </>
      }
      className={className}
    />
  )

  return trial.ghostly ? <GhostlyItem onTimeout={onTimeout}>{item}</GhostlyItem> : item
}
