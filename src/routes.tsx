import { type GameId } from '@app-shared/data'
import { faArchway, faDragon, faUser, faUserGroup } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { type ParseKeys } from 'i18next'
import { type ReactElement } from 'react'
import { type RouteObject } from 'react-router'
import BossesPage from './app/genshin/bosses/page'
import CharactersPage from './app/genshin/characters/page'
import DomainsPage from './app/genshin/domains/page'
import TeamsPage from './app/genshin/teams/page'
import Layout from './app/layout'
import HomePage from './app/page'
import SettingsPage from './app/settings/page'
import { Providers } from './core/providers'

interface AppRoute {
  to: string
  labelKey: ParseKeys
  element: ReactElement
  icon?: ReactElement
}

const appRoutes: AppRoute[] = [
  { to: '/', labelKey: 'general.label.home', element: <HomePage /> },
  {
    to: '/genshin/characters',
    labelKey: 'genshin.label.characters',
    element: <CharactersPage />,
    icon: <FontAwesomeIcon icon={faUser} aria-hidden className="opacity-70" />,
  },
  {
    to: '/genshin/teams',
    labelKey: 'genshin.label.teams',
    element: <TeamsPage />,
    icon: <FontAwesomeIcon icon={faUserGroup} aria-hidden className="opacity-70" />,
  },
  {
    to: '/genshin/bosses',
    labelKey: 'genshin.label.bosses',
    element: <BossesPage />,
    icon: <FontAwesomeIcon icon={faDragon} aria-hidden className="opacity-70" />,
  },
  {
    to: '/genshin/domains',
    labelKey: 'genshin.label.domains',
    element: <DomainsPage />,
    icon: <FontAwesomeIcon icon={faArchway} aria-hidden className="opacity-70" />,
  },
  { to: '/settings', labelKey: 'general.label.settings', element: <SettingsPage /> },
]

const gameRouteDefaults: Record<GameId, string> = {
  genshin: '/genshin/characters',
}

const routes: RouteObject[] = [
  {
    path: '/',
    element: (
      <Providers>
        <Layout />
      </Providers>
    ),
    children: appRoutes.map(({ to, element }) =>
      to === '/' ? { index: true, element } : { path: to.slice(1), element },
    ),
  },
]

export { appRoutes, gameRouteDefaults, routes, type AppRoute }
