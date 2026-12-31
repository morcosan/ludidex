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

  const glassClass = cx('bg-color-bg-page border-color-border-inset shadow-below-sm rounded-lg border backdrop-blur-md')

  return (
    <div className="relative flex h-full flex-col">
      <ImageSlideshow
        srcs={getGameBackgrounds()}
        interval={BACKGROUND_SWAP_INTERVAL}
        transition={BACKGROUND_SWAP_DURATION}
        className="absolute! inset-0 -z-10"
      />

      {/* PAGE */}
      <div
        className={cx('py-xs-5 relative flex min-h-0 flex-1', glassClass)}
        style={{ margin: 'var(--app-mobile-layout-m)' }}
      >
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
        className={cx('mx-xs-3', glassClass)}
        style={{ height: 'var(--app-bottom-bar-h)', marginBottom: 'var(--app-bottom-bar-mb)' }}
        onClickMenu={() => setIsNavMenuOpen((open) => !open)}
      />

      {/* MENUS */}
      <FiltersMenu />
    </div>
  )
}
