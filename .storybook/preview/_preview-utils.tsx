import {
  A11yService,
  type ColorMode,
  ConfigService,
  type HOC,
  HocComposer,
  ThemeService,
  ViewportService,
} from '@design-system'
import { type StoryShortcut } from '@storybook-docs'
import { type ComponentType, type ReactNode, StrictMode } from 'react'
import { type DocsCanvasBg, DocsCanvasService } from '../docs/services/docs-canvas-service'

interface GlobalConfig<T> {
  description: string
  toolbar: {
    items: Array<{ value: T; title: string; icon: string }>
  }
}
interface GlobalTypes {
  colorMode?: GlobalConfig<ColorMode>
  canvasBg?: GlobalConfig<DocsCanvasBg>
}
interface GlobalDefaults {
  colorMode?: ColorMode | '_reset'
  canvasBg?: DocsCanvasBg | '_reset'
}
interface PreviewToolbar {
  globalTypes: GlobalTypes
  initialGlobals: GlobalDefaults
}
interface PreviewStory {
  decorators: Array<(Story: ComponentType, ctx: StoryContext) => ReactNode>
}
interface PreviewDocs {
  components: {
    [key: string]: JsxFn<any>
  }
  container: ({ children, context }: DocsContainerProps) => ReactNode
}
interface StoryContext<C = any, A = any> {
  globals: GlobalDefaults
  tags: string[]
  viewMode: 'docs' | 'story'
  args: C
  initialArgs?: Record<string, unknown>
  argTypes: Record<string, A>
  children?: ReactNode
  parameters: {
    argOrder?: string[]
    shortcuts?: StoryShortcut[]
    [key: string]: any
  }
}
interface DocsContainerProps {
  children: ReactNode
  context: {
    attachedCSFFiles: Set<unknown>
    store: { userGlobals: { globals: GlobalDefaults } }
  }
}

interface DocsComponentProps {
  className?: string
  children: string | { props: ReactProps }
}

const computeServices = (providers: HOC[], globals: GlobalDefaults): HOC[] => {
  const colorMode = !globals.colorMode || globals.colorMode === '_reset' ? 'light' : globals.colorMode
  const canvasBg = !globals.canvasBg || globals.canvasBg === '_reset' ? 'grid' : globals.canvasBg
  const hoc = HocComposer.hoc
  return [
    hoc(StrictMode, {}),
    hoc(ConfigService, {}),
    hoc(A11yService, {}),
    hoc(ViewportService, {}),
    hoc(ThemeService, { cookieKeyMode: 'ds-color-mode', colorMode }),
    hoc(DocsCanvasService, { canvasBg }),
    ...providers,
  ]
}

export { computeServices }
export type {
  DocsComponentProps,
  DocsContainerProps,
  GlobalConfig,
  GlobalDefaults,
  GlobalTypes,
  PreviewDocs,
  PreviewStory,
  PreviewToolbar,
  StoryContext,
}
