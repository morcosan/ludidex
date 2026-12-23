import LogoIcon from '@app-shared/assets/logo-icon.svg?react'
import { useUserAssetsStore } from '@app-shared/state/use-user-assets'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useUserLocalPrefsStore } from '@app-shared/state/use-user-local-prefs'
import {
  A11yService,
  ConfigService,
  HocComposer,
  LoadingScreen,
  RoutingService,
  ThemeService,
  ViewportService,
} from '@design-system'
import { StrictMode, useCallback } from 'react'
import { useNavigate } from 'react-router'
import { QueryProvider } from './api'
import { I18nProvider, initClientI18n } from './i18n'

initClientI18n()
useUserDataStore.getState().initUserData()
useUserLocalPrefsStore.getState().initUserSettings()
useUserAssetsStore.getState().initUserAssets()

const RouterProvider = ({ children }: ReactProps) => {
  const navigate = useNavigate()

  const resolveHref = useCallback((path: string) => {
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
    const hasBasePath =
      !basePath ||
      !path.startsWith('/') ||
      path === basePath ||
      path.startsWith(`${basePath}/`) ||
      path.startsWith(`${basePath}?`) ||
      path.startsWith(`${basePath}#`)

    return hasBasePath ? path : `${basePath}${path}`
  }, [])

  return (
    <RoutingService navigate={navigate} resolveHref={resolveHref}>
      {children}
    </RoutingService>
  )
}

const hoc = HocComposer.hoc
const providers = [
  hoc(StrictMode, {}),
  hoc(ConfigService, {}),
  hoc(A11yService, {}),
  hoc(ViewportService, {}),
  hoc(I18nProvider, {}),
  hoc(QueryProvider, {}),
  hoc(RouterProvider, {}),
  hoc(LoadingScreen, { logo: LogoIcon }),
  hoc(ThemeService, { cookieKeyMode: 'app-color-mode', colorMode: 'light' }),
]

const Providers = ({ children }: ReactProps) => {
  return <HocComposer hocs={providers}>{children}</HocComposer>
}

export { Providers }
