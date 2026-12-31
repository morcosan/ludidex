import { MobileDrawer } from '@app-shared/components'
import { type Game } from '@app-shared/data'
import { type AppRoute } from '../../../routes'
import { GameBar } from '../_shared/game-bar'
import { NavMenu } from '../_shared/nav-menu'
import { type HrefConfig } from '../types'

interface AppMenuProps {
  opened: boolean
  hrefConfig: HrefConfig
  currGame?: Game
  currRoutes?: AppRoute[]
  onClose?: () => void
}

export const AppMenu = (props: AppMenuProps) => {
  const { opened, currGame, currRoutes, hrefConfig, onClose } = props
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
        <div className="pt-xs-5 flex-1">
          {currGame && currRoutes && currRoutes.length > 0 && (
            <NavMenu
              currGame={currGame}
              currRoutes={currRoutes}
              hrefConfig={hrefConfig}
              className="mx-xs-5! w-unset!"
              onClickRoute={onClose}
            />
          )}
        </div>
      </div>
    </MobileDrawer>
  )
}
