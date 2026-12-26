import { Card, Image, TextHighlight } from '@design-system'
import { type GenshinBoss } from '../../data'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { useItemBase } from '../_shared/use-item-base'

export interface BossItemProps extends ReactProps<HTMLDivElement | HTMLButtonElement | HTMLAnchorElement> {
  boss: GenshinBoss
  selected?: boolean
  sortLabel?: string | null
  search?: string
  onClick?: (boss: GenshinBoss) => void
}

export const BossItem = (props: BossItemProps) => {
  const { boss, selected, sortLabel, search, className, children, onClick, ref } = props
  const { getBossImages } = useUserAssetsStore()
  const { renderSortLabel } = useItemBase()

  return (
    <Card
      ref={ref}
      state={selected ? 'selected' : 'active'}
      className={cx('w-lg-1', className)}
      classNames={{ surface: 'p-xs-0!', content: 'relative flex w-full flex-col' }}
      data-boss-item
      onClick={() => onClick?.(boss)}
    >
      {renderSortLabel(sortLabel)}

      <span className="bg-color-blue-16 relative flex aspect-4/3 justify-center overflow-hidden rounded-md">
        <Image srcs={getBossImages(boss.id)} className="h-full object-cover" />
      </span>

      <span
        className={cx('translate-y-xs-0 py-xs-1 min-h-lh rounded-b-md', 'text-size-xs truncate text-center leading-1')}
      >
        <TextHighlight text={boss.name} keyword={search} />
      </span>

      {children}
    </Card>
  )
}
