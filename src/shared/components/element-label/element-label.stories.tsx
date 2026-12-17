import { defineMeta, DocsPage } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_ELEMENT_TYPES } from '../../data'
import { ElementLabel } from './element-label'

const meta: Meta = {
  title: 'App / Components / Element Label',
  ...defineMeta(ElementLabel, {
    props: {
      element: 'anemo',
      shielded: false,
      size: 'md',
      labelPos: 'right',
      tooltip: '',
      className: '',
      style: {},
    },
    inlineRadios: [['element', GENSHIN_ELEMENT_TYPES], 'labelPos', 'size'],
    clearDefaults: ['element'],
  }),
}

const Default: StoryObj<typeof ElementLabel> = {
  tags: ['autodocs', 'controls'],
}

const ElementLabelVariants = () => {
  const sizes: ('xs' | 'sm' | 'md')[] = ['xs', 'sm', 'md']
  const labelPositions: ('left' | 'right' | 'none')[] = ['left', 'right', 'none']

  return (
    <DocsPage type="component">
      <div className="gap-y-sm-7 flex flex-col">
        <div className="gap-y-xs-3 flex flex-col">
          <h2>Sizes:</h2>
          {sizes.map((size) => (
            <div key={size} className="gap-x-xs-9 grid grid-cols-[2rem_repeat(9,1fr)] items-center">
              <span className="text-size-xs text-color-text-subtle">{size}</span>
              {GENSHIN_ELEMENT_TYPES.map((type) => (
                <div key={type} className="gap-xs-2 flex w-full justify-center">
                  <ElementLabel element={type} size={size} labelPos="none" />
                  <ElementLabel element={type} size={size} labelPos="none" shielded />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="gap-y-xs-3 flex flex-col">
          <h2>Label positions:</h2>
          <div className="gap-x-sm-5 grid grid-cols-3">
            {labelPositions.map((labelPos) => (
              <div key={labelPos} className="gap-y-xs-2 flex flex-col">
                <span
                  className={cx('text-size-xs text-color-text-subtle', labelPos === 'left' ? 'self-end' : 'self-start')}
                >
                  {labelPos}
                </span>
                <div className={cx('gap-xs-3 flex flex-col', labelPos === 'left' ? 'items-end' : 'items-start')}>
                  {GENSHIN_ELEMENT_TYPES.map((type) => (
                    <ElementLabel key={type} element={type} labelPos={labelPos} className="h-xs-8" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DocsPage>
  )
}

const Variants: StoryObj<typeof ElementLabel> = {
  render: () => <ElementLabelVariants />,
}

export default meta
export { Default, Variants }
