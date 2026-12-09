import { createContext, useContext, useMemo } from 'react'

/**
 * Context
 */
type NavigateFn = (path: string) => void
type ResolveHrefFn = (path: string) => string
type Store = {
  navigate: NavigateFn
  resolveHref: ResolveHrefFn
}
const Context = createContext<Store>({
  navigate: () => {},
  resolveHref: (path) => path,
})
const useRoutingService = () => useContext(Context)

/**
 * Provider
 */
interface Props extends ReactProps {
  navigate: NavigateFn
  resolveHref: ResolveHrefFn
}

const RoutingService = ({ navigate, resolveHref, children }: Props) => {
  const store: Store = useMemo(
    () => ({
      navigate,
      resolveHref,
    }),
    [navigate, resolveHref],
  )

  return <Context.Provider value={store}>{children}</Context.Provider>
}

/**
 * Export
 */
// eslint-disable-next-line react-refresh/only-export-components
export { RoutingService, useRoutingService }
