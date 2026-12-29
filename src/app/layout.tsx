import LogoIcon from '@app-shared/assets/logo-icon.svg?react'
import { ImageSlideshow, type ImageSlideshowHandle } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL, GAMES } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { isPathUnderSegment } from '@app-shared/utils/various'
import { Card, Image, useViewportService } from '@design-system'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Outlet, useLocation } from 'react-router'
import { appRoutes, gameRouteDefaults } from '../routes'
import { QuickSettings } from './_layout/_desktop-partials/quick-settings'
import { type GameHrefs, Sidebar } from './_layout/_desktop-partials/sidebar'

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
  const currRoutes = currGame ? appRoutes.filter(({ to }) => to.startsWith(`/${currGame.id}/`)) : []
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
        {currGame && (
          <Sidebar currGame={currGame} currRoutes={currRoutes} gameHrefs={gameHrefs} isNavCollapsed={isNavCollapsed} />
        )}

        {/* CONTENT */}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
