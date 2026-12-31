import LogoIcon from '@app-shared/assets/logo-icon.svg?react'
import { GAMES, type Game } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { Card, Image } from '@design-system'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { gameRouteDefaults } from '../../../routes'
import { type HrefConfig } from '../types'

interface GameBarProps extends ReactProps {
  hrefConfig: HrefConfig
  currGame?: Game
  onClickLogo?: () => void
  onClickGame?: () => void
}

export const GameBar = (props: GameBarProps) => {
  const { hrefConfig, currGame, children, className, onClickLogo, onClickGame } = props
  const { t } = useTranslation()
  const { getGameIcons } = useUserAssetsStore()

  return (
    <aside className={cx('px-xs-3 py-xs-6 flex flex-col items-center', className)}>
      {/* LOGO */}
      <Link
        to="/"
        aria-label={t('general.label.appTitle')}
        className="flex-center mb-sm-2 mt-xs-3"
        onClick={onClickLogo}
      >
        <LogoIcon aria-hidden className="size-sm-3" />
      </Link>

      {/* GAMES */}
      <div className="gap-xs-9 -mr-xs-3 pr-xs-3 flex min-h-0 flex-1 flex-col overflow-y-visible">
        {GAMES.map((game) => (
          <Card
            key={game.id}
            state={game.id === currGame?.id ? 'selected' : 'active'}
            size="sm"
            linkHref={hrefConfig[game.id]?.gameHref || gameRouteDefaults[game.id]}
            tooltip={t(game.nameKey)}
            className="size-sm-5"
            classNames={{ surface: 'p-px!' }}
            onClick={onClickGame}
          >
            <Image srcs={getGameIcons()} className="aspect-square size-full rounded-md" />
          </Card>
        ))}
      </div>

      {children}
    </aside>
  )
}
