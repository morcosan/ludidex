import { type ReactElement } from 'react'
import { type ArgTypes, type InputType } from 'storybook/internal/types'
import { fn } from 'storybook/test'

// Keep for later: Storybook v10 cannot load JSDoc for methods
// type RefInstance<C> = JsxProps<C> extends { ref?: Ref<infer R> } ? NonNullable<R> : never
// type MethodKeys<C> = Array<keyof RefInstance<C>>

interface StoryShortcut {
  keys: string[]
  label: string
  fn: () => void
}

type PropKeys<C> = Array<keyof JsxProps<C>>
type ControlType =
  | 'object'
  | 'boolean'
  | 'check'
  | 'inline-check'
  | 'radio'
  | 'inline-radio'
  | 'select'
  | 'multi-select'
  | 'number'
  | 'range'
  | 'file'
  | 'color'
  | 'date'
  | 'text'
  | Array<string | number>
  | false

type Defaults<C> = Partial<JsxProps<C>>
type InlineRadio<C> = keyof JsxProps<C> | [key: keyof JsxProps<C>, options: readonly (string | number)[]]
type ArgsConfig<C> = {
  slots?: Defaults<C>
  props?: Defaults<C>
  events?: PropKeys<C>
  inlineRadios?: InlineRadio<C>[]
  clearDefaults?: PropKeys<C>
  hasRef?: boolean
  shortcuts?: StoryShortcut[]
  render?: (props: any) => ReactElement
}

type ControlParam = {
  header: string
  control?: ControlType
  options?: (string | number)[]
  value?: unknown
}

const defineArgDefault = (value: unknown): string => (typeof value === 'string' ? `'${value}'` : String(value))
const defineArgType = ({ control, header, options, value }: ControlParam): InputType => ({
  control,
  options,
  table: {
    category: header,
    defaultValue: value ? { summary: defineArgDefault(value) } : undefined,
  },
})

const defineArgs = <C>(args: ArgsConfig<C>) => {
  const { slots, props, events, hasRef, clearDefaults, inlineRadios, shortcuts, render } = args
  const argTypes: ArgTypes = {}
  const clearDefaultsKeys = [...(clearDefaults || []), 'id', 'className', 'classNames', 'style']

  Object.keys(slots || {}).forEach(
    (key: string) => (argTypes[key] = defineArgType({ header: 'Slots', control: 'text' })),
  )
  Object.entries(props || {}).forEach(([key, value]: [string, unknown]) => {
    const cKey = key as keyof JsxProps<C>
    const isText = typeof value === 'string'
    const radio = inlineRadios?.find((item) => (Array.isArray(item) ? item[0] === cKey : item === cKey))
    const radioOptions = Array.isArray(radio) ? [...radio[1]] : undefined
    argTypes[key] = defineArgType({
      header: 'Props',
      control: radio ? 'inline-radio' : isText ? 'text' : undefined,
      options: radioOptions,
      value: clearDefaultsKeys.includes(cKey) ? undefined : value,
    })
  })
  events?.forEach((key: keyof JsxProps<C>) => (argTypes[key as string] = defineArgType({ header: 'Events' })))
  hasRef && (argTypes['ref'] = defineArgType({ header: 'Reference', control: false }))

  return {
    argTypes,
    args: {
      ...(slots || {}),
      ...(props || {}),
      ...events?.reduce((acc, event) => ({ ...acc, [event]: fn() }), {}),
    },
    parameters: { shortcuts, argOrder: Object.keys(argTypes) },
    render,
  }
}

const defineMeta = <C>(component: C, config: ArgsConfig<C>) => ({ component, ...defineArgs(config) })

export { defineMeta, type StoryShortcut }
