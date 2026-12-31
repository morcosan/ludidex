import { ImageSlideshow } from '@app-shared/components'
import { BACKGROUND_SWAP_DURATION, BACKGROUND_SWAP_INTERVAL } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { useState } from 'react'
import { Outlet } from 'react-router'
import { BottomBar } from './_mobile-partials/bottom-bar'
import { FiltersMenu } from './_mobile-partials/filters-menu'
import { NavMenu } from './_mobile-partials/nav-menu'

export const MobileLayout = () => {
  const { getGameBackgrounds } = useUserAssetsStore()
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false)

  const glassClass = cx(
    'bg-color-bg-page border-color-white-alpha-10 shadow-below-sm rounded-md border backdrop-blur-md',
  )

  return (
    <div className="relative flex h-full flex-col">
      <ImageSlideshow
        srcs={getGameBackgrounds()}
        interval={BACKGROUND_SWAP_INTERVAL}
        transition={BACKGROUND_SWAP_DURATION}
        className="absolute! inset-0 -z-10"
      />

      {/* PAGE */}
      <div className={cx('py-xs-5 relative m-(--app-mobile-layout-m) flex min-h-0 flex-1', glassClass)}>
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
        className={cx('mx-xs-3 mb-(--app-bottom-bar-mb) h-(--app-bottom-bar-h)', glassClass)}
        onClickMenu={() => setIsNavMenuOpen((open) => !open)}
      />

      {/* MENUS */}
      <FiltersMenu />
    </div>
  )
}
