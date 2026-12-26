import { useCallback, useEffect, useEffectEvent } from 'react'

const MANTINE_POPUP_SELECTOR = '[data-portal]' // All Mantine popups have this
const POPOVER_TRIGGER_ATTR = 'data-popover-trigger'
const POPOVER_DROPDOWN_ATTR = 'data-popover-dropdown'
const POPOVER_TRIGGER_SELECTOR = `[${POPOVER_TRIGGER_ATTR}]`
const POPOVER_DROPDOWN_SELECTOR = `[${POPOVER_DROPDOWN_ATTR}]`

export interface ClickOutsideProps {
  enabled: boolean
  insiders: string[]
  callback: () => void | boolean // Return true to cancel click
}

export const useClickOutside = (props: ClickOutsideProps) => {
  const { enabled, insiders, callback } = props
  const insideSelector = [...insiders, '[data-unsaved-modal]'].join(',')
  const handleOutsideClick = useEffectEvent(callback)

  const isTargetInside = useCallback(
    (target: Element) => {
      if (target.closest(insideSelector)) return true
      if (target.closest(MANTINE_POPUP_SELECTOR)) {
        let dropdown = target.closest<HTMLElement>(POPOVER_DROPDOWN_SELECTOR)
        if (!dropdown) return true // Consider unknown popups as being inside, to avoid issues

        const visited = new Set<string>()
        const triggers = Array.from(document.querySelectorAll<HTMLElement>(POPOVER_TRIGGER_SELECTOR))
        const getTriggerId = (element: HTMLElement) => element.getAttribute(POPOVER_TRIGGER_ATTR)
        const getDropdownId = (element: HTMLElement) => element.getAttribute(POPOVER_DROPDOWN_ATTR)

        while (dropdown) {
          const triggerId = getDropdownId(dropdown)
          if (!triggerId) return false // Broken popover component
          if (visited.has(triggerId)) return false // Broken DOM
          visited.add(triggerId)

          const trigger = triggers.find((element) => getTriggerId(element) === triggerId)
          if (!trigger) return false // Broken popover component
          if (trigger.closest(insideSelector)) return true

          dropdown = trigger.closest<HTMLElement>(POPOVER_DROPDOWN_SELECTOR)
        }
      }
      return false
    },
    [insideSelector],
  )

  useEffect(() => {
    if (!enabled) return

    let cancelled = false

    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (isTargetInside(target)) return
      cancelled = Boolean(handleOutsideClick())
    }

    const handleClick = (event: MouseEvent) => {
      if (!cancelled) return
      cancelled = false
      event.preventDefault()
      event.stopPropagation()
    }

    document.addEventListener('mousedown', handleMouseDown, true)
    document.addEventListener('click', handleClick, true)

    return () => {
      document.removeEventListener('mousedown', handleMouseDown, true)
      document.removeEventListener('click', handleClick, true)
    }
  }, [enabled, isTargetInside])
}
