import { GAMES } from '@app-shared/data'
import { isPathUnderSegment } from '@app-shared/utils/various'
import { useViewportService } from '@design-system'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { appRoutes } from '../routes'
import { DesktopLayout } from './_layout/desktop-layout'
import { MobileLayout } from './_layout/mobile-layout'
import { NavbarProvider } from './_layout/navbar-provider'
import { type HrefConfig } from './_layout/types'

export default function Layout() {
  const { isViewportMaxMD } = useViewportService()
  const location = useLocation()
  const isCurrentGame = (gameId: string) => isPathUnderSegment(location.pathname, gameId)
  const currGame = GAMES.find(({ id }) => isCurrentGame(id))
  const currRoutes = currGame ? appRoutes.filter(({ to }) => to.startsWith(`/${currGame.id}/`)) : undefined
  const currHref = `${location.pathname}${location.search}${location.hash}`
  const [hrefConfig, setHrefConfig] = useState<HrefConfig>({})

  useEffect(() => {
    if (currGame) {
      setHrefConfig((current) => {
        return {
          ...current,
          [currGame.id]: {
            gameHref: currHref,
            pageHrefs: { ...current[currGame.id]?.pageHrefs, [location.pathname]: currHref },
          },
        }
      })
    }
  }, [currHref, currGame, location.pathname])

  return (
    <NavbarProvider>
      <div className="relative h-dvh overflow-hidden">
        {isViewportMaxMD ? (
          <MobileLayout currGame={currGame} currRoutes={currRoutes} hrefConfig={hrefConfig} />
        ) : (
          <DesktopLayout currGame={currGame} currRoutes={currRoutes} hrefConfig={hrefConfig} />
        )}
      </div>
    </NavbarProvider>
  )
}
