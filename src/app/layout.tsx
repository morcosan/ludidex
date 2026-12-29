import LogoIcon from '@app-shared/assets/logo-icon.svg?react'
import { ImageSlideshow, type ImageSlideshowHandle } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL, GAMES } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { isPathUnderSegment } from '@app-shared/utils/various'
import { Button, Card, Image, useViewportService } from '@design-system'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Outlet, useLocation } from 'react-router'
import { appRoutes, gameRouteDefaults } from '../routes'
import { QuickSettings } from './_layout/_desktop-partials/quick-settings'

interface GameHrefs {
  [gameId: string]: {
    game: string
    pages: Record<string, string>
  }
}

export default function Layout() {
  const { t } = useTranslation()
  const { isViewportMaxXL } = useViewportService()
  const { getGameIcons, getGameBackgrounds } = useUserAssetsStore()
  const location = useLocation()
  const bgSlideshowRef = useRef<ImageSlideshowHandle>(null)
  const [isBgLoading, setIsBgLoading] = useState(false)
  const [isNavCollapsed, setIsNavCollapsed] = useState(isViewportMaxXL)
  const isCurrentPath = (gameId: string) => isPathUnderSegment(location.pathname, gameId)
  const currGame = GAMES.find(({ id }) => isCurrentPath(id))
  const pageRoutes = currGame ? appRoutes.filter(({ to }) => to.startsWith(`/${currGame.id}/`)) : []
  const currentHref = `${location.pathname}${location.search}${location.hash}`
  const [gameHrefs, setGameHrefs] = useState<GameHrefs>({})

  useEffect(() => {
    if (currGame) {
      setGameHrefs((hrefs) => {
        return {
          ...hrefs,
          [currGame.id]: {
            game: currentHref,
            pages: { ...hrefs[currGame.id]?.pages, [location.pathname]: currentHref },
          },
        }
      })
    }
  }, [currentHref, currGame, location.pathname])

  useEffect(() => {
    setIsNavCollapsed(isViewportMaxXL)
  }, [isViewportMaxXL])

  return (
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
              <Image srcs={getGameIcons()} className="size-sm-4 rounded-md" />
            </Card>
          ))}
        </div>

        {/* QUICK SETTINGS */}
        <QuickSettings
          isBgLoading={isBgLoading}
          isNavCollapsed={isNavCollapsed}
          onNextBg={() => bgSlideshowRef.current?.next()}
          onToggleNav={() => setIsNavCollapsed((collapsed) => !collapsed)}
        />
      </aside>

      {/* PAGE */}
      <div
        className={cx(
          'm-xs-4 py-xs-5 ml-0! flex min-w-0 flex-1',
          'bg-color-bg-page border-color-border-inset shadow-below-sm rounded-xl border backdrop-blur-md',
        )}
      >
        {/* SIDEBAR */}
        {currGame && pageRoutes.length > 0 && (
          <nav
            className={cx(
              'flex flex-col',
              isNavCollapsed ? 'w-md-0 gap-xs-4 ml-xs-2 mr-xs-6' : 'w-md-7 gap-xs-2 ml-xs-4 mr-xs-9',
            )}
          >
            {/* GAME LOGO */}
            <div aria-label={t(currGame.nameKey)} className="h-sm-2 mb-xs-4 px-xs-2 flex-center gap-xs-2 flex h-full">
              <Image
                srcs={getGameIcons()}
                className="border-color-black-alpha-6 aspect-square h-full rounded-full border"
              />
              <span
                className={cx(
                  'pt-xs-0 leading-xs font-weight-xl flex-1 tracking-wider',
                  'text-size-xs text-color-yellow-1 text-stroke-color-black-alpha-5',
                  isNavCollapsed && 'hidden',
                )}
              >
                {t(currGame.nameKey)}
              </span>
            </div>

            {/* PAGE LINKS */}
            {pageRoutes.map(({ to, labelKey, icon }) => (
              <Button
                key={to}
                linkHref={gameHrefs[currGame.id]?.pages[to] || to}
                state={location.pathname === to ? 'selected' : 'active'}
                variant="menu-default"
                size={isNavCollapsed ? 'xl' : 'lg'}
                classNames={{
                  surface: cx(isNavCollapsed && 'px-xs-0!'),
                  content: cx('gap-xs-2', isNavCollapsed && 'flex-center! pt-xs-0 flex-col'),
                }}
              >
                <span className={isNavCollapsed ? 'text-size-md' : 'text-size-sm'}>{icon}</span>
                <span className={isNavCollapsed ? 'text-size-xxs w-full truncate text-center' : 'text-size-sm'}>
                  {t(labelKey)}
                </span>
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
  )
}
