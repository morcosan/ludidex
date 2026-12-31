import { ImageSlideshow } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { CSS__GLASS_BG } from '@app-shared/utils/css-utils'
import { useState } from 'react'
import { Outlet } from 'react-router'
import { BottomBar } from './_mobile-partials/bottom-bar'
import { FiltersMenu } from './_mobile-partials/filters-menu'
import { NavMenu } from './_mobile-partials/nav-menu'

export const MobileLayout = () => {
  const { getGameBackgrounds } = useUserAssetsStore()
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false)

  return (
    <div className="relative flex h-full flex-col">
      <ImageSlideshow
        srcs={getGameBackgrounds()}
        interval={BACKGROUND_SWAP_INTERVAL}
        transition={BACKGROUND_SWAP_DURATION}
        className="absolute! inset-0 -z-10"
      />

      {/* PAGE */}
      <div className="py-xs-5 relative m-(--app-mobile-layout-m) flex min-h-0 flex-1" css={CSS__GLASS_BG}>
        {/* CONTENT */}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>

        {/* NAV MENU */}
        <NavMenu opened={isNavMenuOpen} />
      </div>

      {/* BOTTOM BAR */}
      <BottomBar
        isMenuOpen={isNavMenuOpen}
        className="mx-xs-3 mb-(--app-bottom-bar-mb) h-(--app-bottom-bar-h)"
        css={CSS__GLASS_BG}
        onClickMenu={() => setIsNavMenuOpen((open) => !open)}
      />

      {/* MENUS */}
      <FiltersMenu />
    </div>
  )
}
