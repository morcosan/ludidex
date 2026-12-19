import { Image, TextHighlight } from '@design-system'
import { type Control } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { type BossFightData } from '../../../state/types'
import { useUserAssetsStore } from '../../../state/use-user-assets'
import { useEnemyElements } from '../../_shared/use-enemy-elements'
import { ElementLabel } from '../../element-label/element-label'
import { GhostlyItem } from '../../ghostly-item/ghostly-item'
import { ItemTemplate } from './item-template'

export interface BossFightItemProps extends ReactProps {
  boss: BossFightData
  control: Control<Record<string, string>>
  editing?: boolean
  search?: string
  onTimeout?: () => void
}

export const BossFightItem = (props: BossFightItemProps) => {
  const { boss, editing, control, search, className, onTimeout } = props
  const { t } = useTranslation()
  const { getBossImages } = useUserAssetsStore()
  const { enemyLabelProps } = useEnemyElements(boss)

  const item = (
    <ItemTemplate
      id={boss.id}
      time={boss.time}
      control={control}
      editing={editing}
      banner={
        <span className="bg-color-grey-4 size-md-1 relative aspect-square overflow-hidden rounded-md">
          <Image srcs={getBossImages(boss.id)} className="size-full object-cover" />
        </span>
      }
      content={
        <span className="gap-xs-2 ml-xs-3 flex min-w-0 flex-1 flex-col leading-1">
          <span className="text-size-sm font-weight-md max-h-sm-2 line-clamp-2 flex items-center">
            <TextHighlight text={boss.name} keyword={search} />
          </span>
          <span className="text-size-xs text-color-text-subtle truncate">
            {boss.type === 'normal' ? t('genshin.bossType.normal') : t('genshin.bossType.legend')}
          </span>
          <span className="text-color-text-subtle gap-xs-1 text-size-xs flex items-center">
            <span className="font-weight-md">{boss.count}x</span>
            {enemyLabelProps.map(({ key, ...labelProps }) => (
              <ElementLabel key={key} size="xs" {...labelProps} />
            ))}
          </span>
        </span>
      }
      className={className}
    />
  )

  return boss.ghostly ? <GhostlyItem onTimeout={onTimeout}>{item}</GhostlyItem> : item
}
