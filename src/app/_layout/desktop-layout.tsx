import LogoIcon from '@app-shared/assets/logo-icon.svg?react'
import { ImageSlideshow, type ImageSlideshowHandle } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL, GAMES, type Game } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { Card, Image, useViewportService } from '@design-system'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Outlet } from 'react-router'
import { type AppRoute, gameRouteDefaults } from '../../routes'
import { QuickSettings } from './_desktop-partials/quick-settings'
import { Sidebar } from './_desktop-partials/sidebar'
import { type GameHrefs } from './types'

interface DesktopLayoutProps {
  currGame?: Game
  currRoutes: AppRoute[]
  gameHrefs: GameHrefs
}

export const DesktopLayout = (props: DesktopLayoutProps) => {
  const { currGame, currRoutes, gameHrefs } = props
  const { t } = useTranslation()
  const { isViewportMaxXL } = useViewportService()
  const { getGameIcons, getGameBackgrounds } = useUserAssetsStore()
  const bgSlideshowRef = useRef<ImageSlideshowHandle>(null)
  const [isBgLoading, setIsBgLoading] = useState(false)
  const [isNavCollapsed, setIsNavCollapsed] = useState(isViewportMaxXL)

  useEffect(() => {
    setIsNavCollapsed(isViewportMaxXL)
  }, [isViewportMaxXL])

  return (
    <div className="relative flex h-full">
      <ImageSlideshow
        ref={bgSlideshowRef}
        srcs={getGameBackgrounds()}
        interval={BACKGROUND_SWAP_INTERVAL}
        transition={BACKGROUND_SWAP_DURATION}
        onLoading={setIsBgLoading}
        className="absolute! inset-0 -z-10"
      />

      {/* GAME BAR */}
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
              state={game.id === currGame?.id ? 'selected' : 'active'}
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
          'py-xs-5 ml-0! flex min-w-0 flex-1',
          'bg-color-bg-page border-color-border-inset shadow-below-sm rounded-xl border backdrop-blur-md',
        )}
        style={{ margin: 'var(--app-desktop-layout-m)' }}
      >
        {/* SIDEBAR */}
        {currGame && currRoutes.length > 0 && (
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
