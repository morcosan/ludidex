import { ImageSlideshow } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { CSS__GLASS_BG } from '@app-shared/utils/css-utils'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useState } from 'react'
import { Outlet } from 'react-router'
import { FilterMenu } from './_mobile-partials/filter-menu'
import { NavMenu } from './_mobile-partials/nav-menu'
import { Navbar } from './_mobile-partials/navbar'

export const MobileLayout = () => {
  const { getGameBackgrounds } = useUserAssetsStore()
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false)
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false)

  useClickOutside({
    enabled: isNavMenuOpen,
    insiders: ['[data-app-drawer]', '[data-nav-menu-button]'],
    callback: () => setIsNavMenuOpen(false),
  })

  useClickOutside({
    enabled: isFilterMenuOpen,
    insiders: ['[data-app-drawer]', '[data-filter-menu-button]'],
    callback: () => setIsFilterMenuOpen(false),
  })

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
      </div>

      {/* NAVBAR */}
      <Navbar
        isMenuOpen={isNavMenuOpen}
        isFilterMenuOpen={isFilterMenuOpen}
        className="m-(--app-mobile-layout-m) mt-0 h-(--app-mobile-navbar-h)"
        css={CSS__GLASS_BG}
        onClickNavMenu={() => setIsNavMenuOpen((open) => !open)}
        onClickFilterMenu={() => setIsFilterMenuOpen((open) => !open)}
      />

      {/* MENUS */}
      <NavMenu opened={isNavMenuOpen} />
      <FilterMenu opened={isFilterMenuOpen} />
    </div>
  )
}
