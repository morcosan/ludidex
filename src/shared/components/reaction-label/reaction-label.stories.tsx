import { defineMeta, DocsPage } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_ELEMENT_REACTIONS } from '../../data'
import { ReactionLabel } from './reaction-label'

const meta: Meta = {
  title: 'App / Components / Reaction Label',
  ...defineMeta(ReactionLabel, {
    props: {
      reaction: 'vaporize',
      size: 'md',
      labelPos: 'right',
      tooltip: '',
      className: '',
      style: {},
    },
    inlineRadios: [['reaction', GENSHIN_ELEMENT_REACTIONS], 'labelPos', 'size'],
    clearDefaults: ['reaction'],
  }),
}

const Default: StoryObj<typeof ReactionLabel> = {
  tags: ['autodocs', 'controls'],
}

const ReactionLabelVariants = () => {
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
              <div className="gap-xs-5 grid grid-cols-12 items-center">
                {GENSHIN_ELEMENT_REACTIONS.map((reaction) => (
                  <ReactionLabel
                    key={reaction}
                    reaction={reaction}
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
                  {GENSHIN_ELEMENT_REACTIONS.map((reaction) => (
                    <ReactionLabel key={reaction} reaction={reaction} labelPos={labelPos} className="h-xs-8" />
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

const Variants: StoryObj<typeof ReactionLabel> = {
  render: () => <ReactionLabelVariants />,
}

export default meta
export { Default, Variants }
