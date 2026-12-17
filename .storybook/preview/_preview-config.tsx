import { type HOC, HocComposer } from '@design-system'
import { DocsContainer } from '@storybook/addon-docs/blocks'
import { type ComponentType } from 'react'
import { fn } from 'storybook/test'
import { DocsCodeBlock, DocsPage } from '../docs'
import { fixBrokenCSS } from './_preview-css-fix'
import {
  computeServices,
  type DocsComponentProps,
  type DocsContainerProps,
  type GlobalConfig,
  type GlobalDefaults,
  type GlobalTypes,
  type PreviewDocs,
  type PreviewStory,
  type PreviewToolbar,
  type StoryContext,
} from './_preview-utils'

type ArgType = {
  type?: {
    name?: string
    raw?: string
    value?: { name: string; value?: string }[]
  }
  control?: { type: string }
  table?: {
    type?: {
      summary?: string
      detail?: string
    }
    [key: string]: unknown
  }
}

const argTypesEnhancers = [
  ({ argTypes, initialArgs = {}, parameters }: StoryContext<any, ArgType>) => {
    Object.keys(argTypes).forEach((key: string) => {
      const arg = argTypes[key]
      const type = arg.type

      // Force all props of type string to be displayed as single line textarea
      if (type?.name === 'union' && Array.isArray(type.value) && type.value.some((t: any) => t.name === 'string')) {
        arg.control = { type: 'text' }
      }

      // Show raw TS type if docgen cannot resolve type
      const typeName = arg.table?.type?.summary
      if (typeof typeName === 'string' && typeName.startsWith('unknown[') && typeof type?.raw === 'string') {
        arg.table = {
          ...arg.table,
          type: { ...arg.table?.type, summary: type.raw },
        }
      }

      // Show object types with one member per line
      const summary = arg.table?.type?.summary
      if (typeof summary === 'string' && summary.startsWith('{')) {
        const body = summary.replace(/^\{\s*|\s*\}$/g, '').replace(/\s+(?=\w+\??:)/g, '\n  ')
        arg.table = {
          ...arg.table,
          type: { summary: `{\n  ${body}\n}` },
        }
      }

      // Prevent Storybook from moving untyped args to the top
      if (!arg.type && key in initialArgs) {
        const type = typeof initialArgs[key]
        const name = Array.isArray(initialArgs[key])
          ? 'array'
          : ['string', 'number', 'boolean', 'function'].includes(type)
            ? type
            : 'object'
        arg.type = { name }
      }
    })

    const order = parameters.argOrder
    return order
      ? Object.fromEntries([
          ...order.filter((key) => key in argTypes).map((key) => [key, argTypes[key]]),
          ...Object.entries(argTypes).filter(([key]) => !order.includes(key)),
        ])
      : argTypes
  },
]

const toolbarConfig = {
  globalTypes: {
    colorMode: {
      description: 'Change color mode',
      toolbar: {
        items: [
          { value: 'light', title: 'Light', icon: 'sun' as any },
          { value: 'dark', title: 'Dark', icon: 'moon' as any },
        ],
      },
    },
    canvasBg: {
      description: 'Change canvas background',
      toolbar: {
        items: [
          { value: 'grid', title: 'Grid', icon: 'photo' as any },
          { value: 'tiles', title: 'Tiles', icon: 'photo' as any },
          { value: 'blank', title: 'Blank', icon: 'photo' as any },
          { value: 'page', title: 'Page', icon: 'photo' as any },
        ],
      },
    },
  },
  initialGlobals: {
    colorMode: 'light',
    canvasBg: 'grid',
  },
} satisfies PreviewToolbar

const getStoryConfig = (providers: HOC[]) => {
  return {
    decorators: [
      (Story: ComponentType, { globals, tags, viewMode, parameters }: StoryContext) => {
        return (
          <HocComposer hocs={computeServices(providers, globals)}>
            {tags.includes('autodocs') || tags.includes('controls') ? (
              <DocsPage type={viewMode === 'docs' ? 'autodocs' : 'component'} shortcuts={parameters.shortcuts}>
                <Story />
              </DocsPage>
            ) : (
              <Story />
            )}
          </HocComposer>
        )
      },
    ],
  } satisfies PreviewStory
}

const getDocsConfig = (providers: HOC[]) => {
  return {
    components: {
      pre: ({ children: childrenProp, className: classNameProp }: DocsComponentProps) => {
        let children, className

        if (typeof childrenProp === 'string') {
          children = childrenProp
          className = classNameProp
        } else {
          children = childrenProp?.props.children
          className = childrenProp?.props.className
        }

        return <DocsCodeBlock code={String(children)} language={className?.replace('language-', '') as any} />
      },
    },

    // eslint-disable-next-line react/only-export-components
    container: function Story(props: DocsContainerProps) {
      const { children, context } = props
      const isAutodocs = context.attachedCSFFiles?.size > 0

      fixBrokenCSS()

      return isAutodocs ? (
        <DocsContainer {...(props as any)} />
      ) : (
        <HocComposer hocs={computeServices(providers, context.store.userGlobals.globals)}>
          <DocsContainer {...(props as any)}>
            <DocsPage type="mdx">{children}</DocsPage>
          </DocsContainer>
        </HocComposer>
      )
    },
  } satisfies PreviewDocs
}

const mockNavigateFn = fn().mockName('navigate')
const mockNavigate = (...args: any[]) => {
  mockNavigateFn(...args)
  window.dispatchEvent(new CustomEvent('sb:navigate', { detail: args }))
}

export { argTypesEnhancers, getDocsConfig, getStoryConfig, mockNavigate, toolbarConfig }
export type { GlobalConfig, GlobalDefaults, GlobalTypes, StoryContext }
