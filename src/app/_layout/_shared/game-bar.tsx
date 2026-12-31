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
        <LogoIcon aria-hidden className="h-sm-3 w-sm-3" />
      </Link>

      {/* GAMES */}
      <div className="gap-xs-9 flex flex-col">
        {GAMES.map((game) => (
          <Card
            key={game.id}
            state={game.id === currGame?.id ? 'selected' : 'active'}
            size="sm"
            linkHref={hrefConfig[game.id]?.gameHref || gameRouteDefaults[game.id]}
            tooltip={t(game.nameKey)}
            classNames={{ surface: 'p-px!', content: 'flex-center h-full w-full' }}
            onClick={onClickGame}
          >
            <Image srcs={getGameIcons()} className="size-sm-4 rounded-md" />
          </Card>
        ))}
      </div>

      {children}
    </aside>
  )
}
