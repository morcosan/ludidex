import { type Game } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { Button, Image } from '@design-system'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { type AppRoute } from '../../../routes'
import { type HrefConfig } from '../types'

interface SidebarProps extends ReactProps {
  hrefConfig: HrefConfig
  currGame: Game
  currRoutes: AppRoute[]
  collapsed?: boolean
  onClickRoute?: () => void
}

export const NavMenu = (props: SidebarProps) => {
  const { currGame, currRoutes, hrefConfig, collapsed, className, onClickRoute } = props
  const { t } = useTranslation()
  const { getGameIcons } = useUserAssetsStore()
  const location = useLocation()

  return (
    <nav
      className={cx(
        'flex flex-col',
        collapsed ? 'w-md-0 gap-xs-4 ml-xs-2 mr-xs-6' : 'w-md-7 gap-xs-2 ml-xs-4 mr-xs-9',
        className,
      )}
    >
      {/* GAME LOGO */}
      <div aria-label={t(currGame.nameKey)} className="h-sm-2 mb-xs-4 px-xs-2 flex-center gap-xs-2 flex h-full">
        <Image srcs={getGameIcons()} className="border-color-black-alpha-6 aspect-square h-full rounded-full border" />
        <span
          className={cx(
            'pt-xs-0 leading-xs font-weight-xl flex-1 tracking-wider',
            'text-size-xs text-color-yellow-1 text-stroke-color-black-alpha-6',
            collapsed && 'hidden',
          )}
        >
          {t(currGame.nameKey)}
        </span>
      </div>

      {/* ROUTE LINKS */}
      {currRoutes.map(({ to, labelKey, icon }) => (
        <Button
          key={to}
          linkHref={hrefConfig[currGame.id]?.pageHrefs[to] || to}
          state={location.pathname === to ? 'selected' : 'active'}
          variant="menu-default"
          size={collapsed ? 'xl' : 'lg'}
          classNames={{
            surface: cx(collapsed && 'px-xs-0!'),
            content: cx('gap-xs-2', collapsed && 'flex-center! pt-xs-0 flex-col'),
          }}
          onClick={onClickRoute}
        >
          <span className={collapsed ? 'text-size-md' : 'text-size-sm'}>{icon}</span>
          <span className={collapsed ? 'text-size-xxs w-full truncate text-center' : 'text-size-sm'}>
            {t(labelKey)}
          </span>
        </Button>
      ))}
    </nav>
  )
}
