import { GAMES } from '@app-shared/data'
import { isPathUnderSegment } from '@app-shared/utils/various'
import { useViewportService } from '@design-system'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { appRoutes } from '../routes'
import { type GameHrefs } from './_layout/_desktop-partials/sidebar'
import { DesktopLayout } from './_layout/desktop-layout'
import { MobileLayout } from './_layout/mobile-layout'

export default function Layout() {
  const { isViewportMaxMD } = useViewportService()
  const location = useLocation()
  const isCurrGame = (gameId: string) => isPathUnderSegment(location.pathname, gameId)
  const currGame = GAMES.find(({ id }) => isCurrGame(id))
  const currRoutes = currGame ? appRoutes.filter(({ to }) => to.startsWith(`/${currGame.id}/`)) : []
  const currHref = `${location.pathname}${location.search}${location.hash}`
  const [gameHrefs, setGameHrefs] = useState<GameHrefs>({})

  useEffect(() => {
    if (currGame) {
      setGameHrefs((hrefs) => {
        return {
          ...hrefs,
          [currGame.id]: {
            game: currHref,
            pages: { ...hrefs[currGame.id]?.pages, [location.pathname]: currHref },
          },
        }
      })
    }
  }, [currHref, currGame, location.pathname])

  return (
    <div className="relative h-dvh overflow-hidden">
      {isViewportMaxMD ? (
        <MobileLayout />
      ) : (
        <DesktopLayout currGame={currGame} currRoutes={currRoutes} isCurrGame={isCurrGame} gameHrefs={gameHrefs} />
      )}
    </div>
  )
}
