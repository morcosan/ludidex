import clsx from 'clsx'

globalThis.cx = clsx
globalThis.log = (...args: unknown[]) => console.log(...args)

if (ENV__NO_CSS_BLUR) {
  document.documentElement.setAttribute('data-no-css-blur', 'true')
}
