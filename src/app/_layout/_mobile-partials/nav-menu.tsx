import { MobileDrawer } from '@app-shared/components'
import { type Game } from '@app-shared/data'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { Button, Image } from '@design-system'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { type AppRoute } from '../../../routes'
import { GameBar } from '../_shared/game-bar'
import { type HrefConfig } from '../types'

interface NavMenuProps {
  opened: boolean
  hrefConfig: HrefConfig
  currGame?: Game
  currRoutes?: AppRoute[]
  onClose?: () => void
}

export const NavMenu = (props: NavMenuProps) => {
  const { opened, currGame, currRoutes, hrefConfig, onClose } = props
  const { t } = useTranslation()
  const { getGameIcons } = useUserAssetsStore()
  const location = useLocation()
  return (
    <MobileDrawer opened={opened} position="left">
      <div className="flex h-full">
        <GameBar
          currGame={currGame}
          hrefConfig={hrefConfig}
          className="border-color-border-subtle border-r"
          onClickLogo={onClose}
          onClickGame={onClose}
        />

        {/* PAGE NAV */}
        {currGame && currRoutes && currRoutes.length > 0 && (
          <nav className="px-xs-4 py-xs-5 gap-xs-2 flex min-w-0 flex-1 flex-col overflow-y-auto">
            {/* GAME LOGO */}
            <div className="h-sm-2 mb-xs-4 px-xs-2 gap-xs-2 flex-center flex shrink-0">
              <Image
                srcs={getGameIcons()}
                className="border-color-black-alpha-6 aspect-square h-full rounded-full border"
              />
              <span
                className={cx(
                  'pt-xs-0 leading-xs font-weight-xl flex-1 tracking-wider',
                  'text-size-xs text-color-yellow-1 text-stroke-color-black-alpha-5',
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
                size="lg"
                classNames={{ content: 'gap-xs-2' }}
                onClick={onClose}
              >
                <span className="text-size-sm">{icon}</span>
                <span className="text-size-sm">{t(labelKey)}</span>
              </Button>
            ))}
          </nav>
        )}
      </div>
    </MobileDrawer>
  )
}
