import { MenuSection, MobileDrawer } from '@app-shared/components'
import { type Game } from '@app-shared/data'
import { useTranslation } from 'react-i18next'
import { type AppRoute } from '../../../routes'
import { GameBar } from '../_shared/game-bar'
import { NavMenu } from '../_shared/nav-menu'
import { SettingsMenu } from '../_shared/settings-menu'
import { type HrefConfig } from '../types'

interface AppMenuProps {
  opened: boolean
  hrefConfig: HrefConfig
  currGame?: Game
  currRoutes?: AppRoute[]
  isBgLoading?: boolean
  onClickNextBg?: () => void
  onClose?: () => void
}

export const AppMenu = (props: AppMenuProps) => {
  const { opened, currGame, currRoutes, hrefConfig, isBgLoading = false, onClickNextBg, onClose } = props
  const { t } = useTranslation()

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
        <div className="pt-xs-5 flex flex-1 flex-col">
          {currGame && currRoutes && currRoutes.length > 0 && (
            <NavMenu
              currGame={currGame}
              currRoutes={currRoutes}
              hrefConfig={hrefConfig}
              className="mx-xs-5! w-unset!"
              onClickRoute={onClose}
            />
          )}

          {/* QUICK SETTINGS */}
          <MenuSection title={t('general.label.quickSettings')} className="mx-xs-5 mb-xs-9 mt-auto">
            <SettingsMenu
              isBgLoading={isBgLoading}
              isNavCollapsed={false}
              onClickNextBg={onClickNextBg}
              onClickSettings={onClose}
            />
          </MenuSection>
        </div>
      </div>
    </MobileDrawer>
  )
}
