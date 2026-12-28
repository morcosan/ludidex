import plugin from 'tailwindcss/plugin'

const STROKE_WIDTH_VAR = '--text-stroke-width'
const STROKE_COLOR_VAR = '--text-stroke-color'

export default plugin(({ matchUtilities, theme }) => {
  const colors: Record<string, string> = {}
  const source = (theme('colors') ?? {}) as Record<string, unknown>

  for (const [key, value] of Object.entries(source)) {
    if (key.startsWith('color-') && typeof value === 'string') {
      colors[key] = value
    }
  }

  const widths: Record<string, string> = Object.fromEntries(Array.from({ length: 11 }, (_, n) => [String(n), `${n}px`]))

  matchUtilities(
    {
      'text-stroke': (value: string) => ({
        ...(/^[\d.]/.test(value) ? { [STROKE_WIDTH_VAR]: value } : { [STROKE_COLOR_VAR]: value }),
        '--w': `var(${STROKE_WIDTH_VAR})`,
        '--c': `var(${STROKE_COLOR_VAR})`,
        'text-shadow': [
          'calc(var(--w) * -1) 0 var(--c)',
          'var(--w) 0 var(--c)',
          '0 calc(var(--w) * -1) var(--c)',
          '0 var(--w) var(--c)',
          'calc(var(--w) * -1) calc(var(--w) * -1) var(--c)',
          'var(--w) calc(var(--w) * -1) var(--c)',
          'calc(var(--w) * -1) var(--w) var(--c)',
          'var(--w) var(--w) var(--c)',
        ].join(', '),
      }),
    },
    { values: { ...widths, ...colors }, type: ['length', 'color'] },
  )
})
