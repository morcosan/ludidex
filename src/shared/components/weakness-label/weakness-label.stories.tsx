import { defineMeta, DocsPage } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_ENEMY_WEAKNESSES } from '../../data'
import { WeaknessLabel } from './weakness-label'

const meta: Meta = {
  title: 'App / Components / Weakness Label',
  ...defineMeta(WeaknessLabel, {
    props: {
      weakness: 'pyro',
      size: 'md',
      labelPos: 'right',
      tooltip: '',
      className: '',
      style: {},
    },
    inlineRadios: [['weakness', GENSHIN_ENEMY_WEAKNESSES], 'labelPos', 'size'],
    clearDefaults: ['weakness'],
  }),
}

const Default: StoryObj<typeof WeaknessLabel> = {
  tags: ['autodocs', 'controls'],
}

const WeaknessLabelVariants = () => {
  const sizes: ('xs' | 'sm' | 'md')[] = ['xs', 'sm', 'md']
  const labelPositions: ('left' | 'right' | 'none')[] = ['left', 'right', 'none']

  return (
    <DocsPage type="component">
      <div className="gap-y-sm-7 py-xs-9 flex flex-col">
        <div className="gap-y-xs-9 flex flex-col">
          <h2>Sizes:</h2>
          {sizes.map((size) => (
            <div key={size} className="gap-xs-9 flex">
              <span className="text-size-xs text-color-text-subtle w-fit">{size}</span>
              <div className="gap-xs-5 grid grid-cols-13 items-center">
                {GENSHIN_ENEMY_WEAKNESSES.map((weakness) => (
                  <WeaknessLabel
                    key={weakness}
                    weakness={weakness}
                    size={size}
                    labelPos="none"
                    className="w-full justify-center"
                  />
                ))}
              </div>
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
                  {GENSHIN_ENEMY_WEAKNESSES.map((weakness) => (
                    <WeaknessLabel key={weakness} weakness={weakness} labelPos={labelPos} className="h-xs-8" />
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

const Variants: StoryObj<typeof WeaknessLabel> = {
  render: () => <WeaknessLabelVariants />,
}

export default meta
export { Default, Variants }
