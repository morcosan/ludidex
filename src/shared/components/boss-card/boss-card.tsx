import { Image } from '@design-system'
import { GlobeIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useUserAssetsStore } from '../../state/use-user-assets'
import { CardActions } from '../_shared/card-actions'
import { CardTemplate } from '../_shared/card-template'
import { CharacterTrait } from '../_shared/character-trait'
import { type BossCardProps } from './_types'

export { type BossCardProps } from './_types'

export const BossCard = (props: BossCardProps) => {
  const { boss, className, onClose } = props
  const { t } = useTranslation()
  const { getBossImages, getNationIcons } = useUserAssetsStore()
  const nationIcons = getNationIcons()

  return (
    <CardTemplate
      banner={
        <div className="bg-color-bg-skeleton relative flex aspect-5/4 overflow-hidden rounded-md">
          <Image
            srcs={getBossImages(boss.id)}
            className="duration-sm relative size-full object-cover transition-transform ease-in hover:scale-110"
          />
        </div>
      }
      title={
        <div className="leading-sm">
          <h3>{boss.name}</h3>
          <div className="text-size-xs text-color-text-subtle pb-xs-0 truncate px-px leading-1">{boss.fullName}</div>
        </div>
      }
      actions={<CardActions editing={false} onClose={onClose} />}
      className={className}
      classNames={{ content: 'min-h-[1200px]' }}
    >
      {/* LOCATION */}
      <CharacterTrait
        label={t(`genshin.nation.${boss.nation}`)}
        iconSrcs={nationIcons[boss.nation]}
        icon={
          boss.nation === 'other' ? (
            <GlobeIcon aria-hidden className="h-xs-7 w-xs-7 text-color-text-subtle" />
          ) : undefined
        }
        classNames={{ icon: 'brightness-40', label: 'text-color-text-subtle' }}
      />
    </CardTemplate>
  )
}
