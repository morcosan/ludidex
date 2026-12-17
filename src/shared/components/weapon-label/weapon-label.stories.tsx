import { defineMeta, DocsPage } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { GENSHIN_WEAPON_TYPES } from '../../data'
import { WeaponLabel } from './weapon-label'

const meta: Meta = {
  title: 'App / Components / Weapon Label',
  ...defineMeta(WeaponLabel, {
    props: {
      weapon: 'sword',
      size: 'md',
      labelPos: 'right',
      tooltip: '',
      className: '',
      style: {},
    },
    inlineRadios: [['weapon', GENSHIN_WEAPON_TYPES], 'labelPos', 'size'],
    clearDefaults: ['weapon'],
  }),
}

const Default: StoryObj<typeof WeaponLabel> = {
  tags: ['autodocs', 'controls'],
}

const WeaponLabelVariants = () => {
  const sizes: ('xs' | 'sm' | 'md')[] = ['xs', 'sm', 'md']
  const labelPositions: ('left' | 'right' | 'none')[] = ['left', 'right', 'none']

  return (
    <DocsPage type="component">
      <div className="gap-y-sm-7 flex flex-col">
        <div className="gap-y-xs-3 flex flex-col">
          <h2>Sizes:</h2>
          {sizes.map((size) => (
            <div key={size} className="relative grid grid-cols-6 items-center">
              <span className="text-size-xs text-color-text-subtle">{size}</span>
              {GENSHIN_WEAPON_TYPES.map((weapon) => (
                <WeaponLabel
                  key={weapon}
                  weapon={weapon}
                  size={size}
                  labelPos="none"
                  className="w-full justify-center"
                />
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
                  {GENSHIN_WEAPON_TYPES.map((weapon) => (
                    <WeaponLabel key={weapon} weapon={weapon} labelPos={labelPos} className="h-xs-8" />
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

const Variants: StoryObj<typeof WeaponLabel> = {
  render: () => <WeaponLabelVariants />,
}

export default meta
export { Default, Variants }
