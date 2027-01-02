import { ImageSlideshow, type ImageSlideshowHandle } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL, type Game } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { CSS__GLASS_BG, MOBILE_LAYOUT_MARGIN, MOBILE_NAVBAR_HEIGHT } from '@app-shared/utils/css-utils'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useRef, useState } from 'react'
import { Outlet } from 'react-router'
import { type AppRoute } from '../../routes'
import { AppMenu } from './_mobile-partials/app-menu'
import { Navbar } from './_mobile-partials/navbar'
import { useNavbarContext } from './navbar-provider'
import { type HrefConfig } from './types'

interface MobileLayoutProps {
  hrefConfig: HrefConfig
  currGame?: Game
  currRoutes?: AppRoute[]
}

export const MobileLayout = (props: MobileLayoutProps) => {
  const { hrefConfig, currGame, currRoutes } = props
  const { navbarRef } = useNavbarContext()
  const { getGameBackgrounds } = useUserAssetsStore()
  const bgSlideshowRef = useRef<ImageSlideshowHandle>(null)
  const [isBgLoading, setIsBgLoading] = useState(false)
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false)

  useClickOutside({
    enabled: isNavMenuOpen,
    insiders: ['[data-app-drawer]', '[data-nav-menu-button]'],
    callback: () => setIsNavMenuOpen(false),
  })

  return (
    <div className="relative flex h-full flex-col">
      <ImageSlideshow
        ref={bgSlideshowRef}
        srcs={getGameBackgrounds()}
        interval={BACKGROUND_SWAP_INTERVAL}
        transition={BACKGROUND_SWAP_DURATION}
        onLoading={setIsBgLoading}
        className="absolute! inset-0 -z-10"
      />

      {/* PAGE */}
      <div className="relative flex min-h-0 flex-1" css={{ ...CSS__GLASS_BG, margin: MOBILE_LAYOUT_MARGIN }}>
        {/* CONTENT */}
        <main className="min-w-0 flex-1">
          <Outlet context={{ navbarRef }} />
        </main>
      </div>

      {/* NAVBAR */}
      <Navbar
        isMenuOpen={isNavMenuOpen}
        css={{ ...CSS__GLASS_BG, margin: MOBILE_LAYOUT_MARGIN, marginTop: 0, height: MOBILE_NAVBAR_HEIGHT }}
        onClickNavMenu={() => setIsNavMenuOpen((open) => !open)}
      />

      {/* MENUS */}
      <AppMenu
        opened={isNavMenuOpen}
        currGame={currGame}
        currRoutes={currRoutes}
        hrefConfig={hrefConfig}
        isBgLoading={isBgLoading}
        onClickNextBg={() => bgSlideshowRef.current?.next()}
        onClose={() => setIsNavMenuOpen(false)}
      />
    </div>
  )
}
