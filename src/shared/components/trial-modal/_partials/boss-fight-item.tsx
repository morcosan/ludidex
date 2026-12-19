import { Image, TextHighlight } from '@design-system'
import { type Control } from 'react-hook-form'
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
  const { getBossImages } = useUserAssetsStore()
  const { enemyLabelProps } = useEnemyElements(boss)
  const isNameAbbrev = /^(?:[a-z]\.)+$/i.test(boss.name)
  const isNamePartial = boss.name.split(' ').every((part) => boss.fullNames[0].includes(part))
  const subtitle = boss.fullNames[isNamePartial || isNameAbbrev ? 1 : 0] || boss.fullNames[0]

  const item = (
    <ItemTemplate
      id={boss.id}
      time={boss.time}
      control={control}
      editing={editing}
      banner={
        <span className="bg-color-blue-16 flex size-full justify-center">
          <Image srcs={getBossImages(boss.id)} className="h-full object-cover" />
        </span>
      }
      title={<TextHighlight text={boss.name} keyword={search} />}
      subtitle={subtitle}
      details={
        <>
          <span className="font-weight-md">{boss.count}x</span>
          {enemyLabelProps.map(({ key, ...labelProps }) => (
            <ElementLabel key={key} size="xs" {...labelProps} />
          ))}
        </>
      }
      className={className}
    />
  )

  return boss.ghostly ? <GhostlyItem onTimeout={onTimeout}>{item}</GhostlyItem> : item
}
