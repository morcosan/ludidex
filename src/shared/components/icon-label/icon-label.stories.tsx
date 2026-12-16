import { defineMeta, DocsPage } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { SparklesIcon } from 'lucide-react'
import { IconLabel } from './icon-label'

const meta: Meta = {
  title: 'App / Components / Icon Label',
  ...defineMeta(IconLabel, {
    props: {
      label: 'Sample',
      icon: <SparklesIcon aria-hidden className="size-[90%]" />,
      tooltip: 'A helpful tooltip',
      size: 'md',
      labelPos: 'right',
      className: '',
      style: {},
    },
    inlineRadios: ['labelPos', 'size'],
  }),
}

const Default: StoryObj<typeof IconLabel> = {
  tags: ['autodocs', 'controls'],
}

const IconLabelVariants = () => {
  const sizes: ('xs' | 'sm' | 'md')[] = ['xs', 'sm', 'md']
  const labelPositions: ('left' | 'right' | 'none')[] = ['left', 'right', 'none']

  return (
    <DocsPage type="component">
      <div className="gap-y-sm-7 flex flex-col">
        <div className="gap-y-xs-3 flex flex-col">
          <h2>Sizes:</h2>
          {sizes.map((size) => (
            <div key={size} className="grid grid-cols-[2rem_auto] items-center gap-xs-5">
              <span className="text-size-xs text-color-text-subtle">{size}</span>
              <IconLabel
                label="Sample"
                icon={<SparklesIcon aria-hidden className="size-[90%]" />}
                size={size}
                labelPos="none"
              />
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
                  <IconLabel
                    label="Sample"
                    icon={<SparklesIcon aria-hidden className="size-[90%]" />}
                    labelPos={labelPos}
                    className="h-xs-8"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DocsPage>
  )
}

const Variants: StoryObj<typeof IconLabel> = {
  render: () => <IconLabelVariants />,
}

export default meta
export { Default, Variants }
