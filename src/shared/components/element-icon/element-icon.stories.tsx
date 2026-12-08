import { defineMeta, DocsPage } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_ELEMENT_TYPES } from '../../data'
import { ElementIcon } from './element-icon'

const meta: Meta = {
  title: 'App / Components / Element Icon',
  ...defineMeta(ElementIcon, {
    props: {
      element: 'anemo',
      shielded: false,
      className: 'size-sm-9',
      style: {},
    },
    inlineRadios: ['element'],
  }),
}

const Default: StoryObj<typeof ElementIcon> = {
  tags: ['autodocs', 'controls'],
}

const Types: StoryObj<typeof ElementIcon> = {
  render() {
    return (
      <DocsPage type="component">
        <div className="gap-xs-9 flex flex-col">
          <div className="gap-xs-5 flex flex-wrap">
            {GENSHIN_ELEMENT_TYPES.map((type) => (
              <ElementIcon key={type} element={type} className="size-sm-3" />
            ))}
          </div>
          <div className="gap-xs-5 flex flex-wrap">
            {GENSHIN_ELEMENT_TYPES.map((type) => (
              <ElementIcon key={type} element={type} className="size-sm-3" shielded />
            ))}
          </div>
        </div>
      </DocsPage>
    )
  },
}

export default meta
export { Default, Types }
