import { defineMeta, DocsPage } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { Fragment, useEffect, useState } from 'react'
import { TIER_LIST_VALUES, type TierListValue } from '../../data'
import { useRankingLabels } from '../../utils/use-ranking-labels'
import { TierListField, type TierListFieldProps } from './tier-list-field'

const meta: Meta = {
  title: 'App / Components / Tier List Field',
  ...defineMeta(TierListField, {
    props: {
      labels: undefined,
      value: 'S',
      iconPos: 'left',
      readonly: false,
      className: '',
    },
    events: ['onChange'],
    inlineRadios: [['value', TIER_LIST_VALUES], 'iconPos'],
    clearDefaults: ['value'],

    render: (props: TierListFieldProps) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const { tierListLabels } = useRankingLabels()
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [value, setValue] = useState<TierListValue | undefined>(props.value)

      // eslint-disable-next-line react-hooks/rules-of-hooks
      useEffect(() => {
        setValue(props.value)
      }, [props.value])

      return <TierListField {...props} labels={tierListLabels} value={value} onChange={setValue} />
    },
  }),
}

const Default: StoryObj<typeof TierListField> = {
  tags: ['autodocs', 'controls'],
}

const TierListVariants = () => {
  const { tierListLabels } = useRankingLabels()
  const tiers: (TierListValue | undefined)[] = [...TIER_LIST_VALUES, undefined]
  const [values, setValues] = useState<(TierListValue | undefined)[]>(tiers)

  return (
    <DocsPage type="component">
      <div className="gap-y-xs-4 gap-x-sm-1 p-xs-8 grid grid-cols-3">
        <h3 className="text-size-lg font-weight-lg pb-xs-3">Editable</h3>
        <h3 className="text-size-lg font-weight-lg pb-xs-3 text-right">Readonly</h3>
        <h3 className="text-size-lg font-weight-lg pb-xs-3">Right/Left</h3>
        {tiers.map((tier, index) => (
          <Fragment key={tier ?? 'no-tier'}>
            <TierListField
              value={values[index]}
              labels={tierListLabels}
              className="w-md-6"
              onChange={(value) =>
                setValues((state) => state.map((item, itemIndex) => (itemIndex === index ? value : item)))
              }
            />
            <TierListField value={tier} labels={tierListLabels} iconPos="right" readonly />
            <TierListField value={tier} labels={tierListLabels} iconPos="left" readonly />
          </Fragment>
        ))}
      </div>
    </DocsPage>
  )
}

const Variants: StoryObj = {
  render: () => <TierListVariants />,
}

export default meta
export { Default, Variants }
