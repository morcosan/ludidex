import { createContext, useContext, useState } from 'react'

interface NavbarContextValue {
  navbarRef: HTMLElement | null
  setNavbarRef: (element: HTMLElement | null) => void
}

const NavbarContext = createContext<NavbarContextValue>({
  navbarRef: null,
  setNavbarRef: () => {},
})

const useNavbarContext = () => useContext(NavbarContext)

const NavbarProvider = ({ children }: ReactProps) => {
  const [navbarRef, setNavbarRef] = useState<HTMLElement | null>(null)

  return <NavbarContext.Provider value={{ navbarRef, setNavbarRef }}>{children}</NavbarContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export { NavbarProvider, useNavbarContext }
