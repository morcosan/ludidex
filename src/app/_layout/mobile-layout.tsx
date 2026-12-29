import { Outlet } from 'react-router'
import { FiltersMenu } from './_mobile-partials/filters-menu'
import { NavMenu } from './_mobile-partials/nav-menu'

export const MobileLayout = () => {
  return (
    <div>
      {/* PAGE */}
      <div
        className={cx(
          'm-xs-4 py-xs-5 ml-0! flex min-w-0 flex-1',
          'bg-color-bg-page border-color-border-inset shadow-below-sm rounded-xl border backdrop-blur-md',
        )}
      >
        {/* CONTENT */}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>

      {/* NAV MENU */}
      <NavMenu />

      {/* FILTERS MENU */}
      <FiltersMenu />

      {/* PREVIEW CARD */}
    </div>
  )
}
