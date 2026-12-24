import LogoIcon from '@app-shared/assets/logo-icon.svg?react'
import { ImageSlideshow, type ImageSlideshowHandle } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL, GAMES } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { isPathUnderSegment } from '@app-shared/utils/various'
import { Button, Card, Image } from '@design-system'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Outlet, useLocation } from 'react-router'
import { Providers } from '../core/providers'
import { appRoutes, gameRouteDefaults } from '../routes'
import { QuickSettings } from './_partials/quick-settings'

interface GameHrefs {
  [gameId: string]: {
    game: string
    pages: Record<string, string>
  }
}

export default function Layout() {
  const { t } = useTranslation()
  const { getGameIcons, getGameBackgrounds } = useUserAssetsStore()
  const location = useLocation()
  const bgSlideshowRef = useRef<ImageSlideshowHandle>(null)
  const [isBgLoading, setIsBgLoading] = useState(false)
  const isCurrentPath = (gameId: string) => isPathUnderSegment(location.pathname, gameId)
  const currentGame = GAMES.find(({ id }) => isCurrentPath(id))
  const gameRoutes = currentGame ? appRoutes.filter(({ to }) => to.startsWith(`/${currentGame.id}/`)) : []
  const currentHref = `${location.pathname}${location.search}${location.hash}`
  const [gameHrefs, setGameHrefs] = useState<GameHrefs>({})

  useEffect(() => {
    if (currentGame) {
      setGameHrefs((hrefs) => {
        return {
          ...hrefs,
          [currentGame.id]: {
            game: currentHref,
            pages: { ...hrefs[currentGame.id]?.pages, [location.pathname]: currentHref },
          },
        }
      })
    }
  }, [currentHref, currentGame, location.pathname])

  return (
    <Providers>
      <div className="relative flex h-dvh overflow-hidden">
        <ImageSlideshow
          ref={bgSlideshowRef}
          srcs={getGameBackgrounds()}
          interval={BACKGROUND_SWAP_INTERVAL}
          transition={BACKGROUND_SWAP_DURATION}
          onLoading={setIsBgLoading}
          className="absolute! inset-0 -z-10"
        />

        {/* SIDEBAR */}
        <aside className="px-xs-3 py-xs-6 flex flex-col items-center">
          {/* LOGO */}
          <Link to="/" aria-label={t('general.label.appTitle')} className="flex-center mb-sm-2 mt-xs-3">
            <LogoIcon aria-hidden className="h-sm-3 w-sm-3" />
          </Link>

          {/* GAMES */}
          <div className="gap-xs-9 flex flex-col">
            {GAMES.map((game) => (
              <Card
                key={game.id}
                state={isCurrentPath(game.id) ? 'selected' : 'active'}
                size="sm"
                linkHref={gameHrefs[game.id]?.game || gameRouteDefaults[game.id]}
                tooltip={t(game.nameKey)}
                classNames={{ surface: 'p-px!', content: 'flex-center h-full w-full' }}
              >
                <Image srcs={getGameIcons()} className="h-sm-4 w-sm-4 rounded-md" />
              </Card>
            ))}
          </div>

          {/* QUICK SETTINGS */}
          <QuickSettings isBgLoading={isBgLoading} onNextBg={() => bgSlideshowRef.current?.next()} />
        </aside>

        {/* PAGE */}
        <div
          className={cx(
            'm-xs-4 py-xs-5 ml-0! flex min-w-0 flex-1',
            'bg-color-bg-page border-color-border-inset shadow-below-sm rounded-xl border backdrop-blur-md',
          )}
        >
          {/* SIDE NAV */}
          {gameRoutes.length > 0 && (
            <nav className="w-md-7 gap-xs-2 mx-xs-9 flex flex-col">
              {gameRoutes.map(({ to, labelKey }) => (
                <Button
                  key={to}
                  linkHref={(currentGame && gameHrefs[currentGame.id]?.pages[to]) || to}
                  state={location.pathname === to ? 'selected' : 'active'}
                  variant="menu-default"
                  size="lg"
                >
                  {t(labelKey)}
                </Button>
              ))}
            </nav>
          )}

          {/* CONTENT */}
          <main className="min-w-0 flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </Providers>
  )
}
