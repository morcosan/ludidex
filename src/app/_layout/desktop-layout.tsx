import { ImageSlideshow, type ImageSlideshowHandle } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL, type Game } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { CSS__GLASS_BG, DESKTOP_LAYOUT_MARGIN } from '@app-shared/utils/css-utils'
import { useViewportService } from '@design-system'
import { useEffect, useRef, useState } from 'react'
import { Outlet } from 'react-router'
import { type AppRoute } from '../../routes'
import { QuickSettings } from './_desktop-partials/quick-settings'
import { Sidebar } from './_desktop-partials/sidebar'
import { GameBar } from './_shared/game-bar'
import { type HrefConfig } from './types'

interface DesktopLayoutProps {
  hrefConfig: HrefConfig
  currGame?: Game
  currRoutes?: AppRoute[]
}

export const DesktopLayout = (props: DesktopLayoutProps) => {
  const { hrefConfig, currGame, currRoutes } = props
  const { isViewportMaxXL } = useViewportService()
  const { getGameBackgrounds } = useUserAssetsStore()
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

      <GameBar currGame={currGame} hrefConfig={hrefConfig}>
        {/* QUICK SETTINGS */}
        <QuickSettings
          isBgLoading={isBgLoading}
          isNavCollapsed={isNavCollapsed}
          onNextBg={() => bgSlideshowRef.current?.next()}
          onToggleNav={() => setIsNavCollapsed((collapsed) => !collapsed)}
        />
      </GameBar>

      {/* PAGE */}
      <div
        className="py-xs-5 flex min-w-0 flex-1"
        css={{ ...CSS__GLASS_BG, margin: DESKTOP_LAYOUT_MARGIN, marginLeft: 0 }}
      >
        {/* SIDEBAR */}
        {currGame && currRoutes && currRoutes.length > 0 && (
          <Sidebar
            currGame={currGame}
            currRoutes={currRoutes}
            hrefConfig={hrefConfig}
            isNavCollapsed={isNavCollapsed}
          />
        )}

        {/* CONTENT */}
        <main className="min-w-0 flex-1">
          <Outlet context={{ navbarRef: null }} />
        </main>
      </div>
    </div>
  )
}
