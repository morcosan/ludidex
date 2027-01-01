import { defineMeta, loremArray } from '@storybook-docs'
import { type Meta, type StoryObj } from '@storybook/react-vite'
import { ItemList, type ItemListProps } from './item-list'

const meta: Meta = {
  title: 'App / Components / Item List',
  ...defineMeta(ItemList, {
    props: {
      tokenKeys: { itemWidth: 'md-9', minGap: 'xs-9', maxGap: 'sm-3' },
      renderCells: undefined,
      centered: false,
      maxCols: 30,
      className: 'mx-md-0 border',
    },

    render: (props: ItemListProps) => (
      <div className="h-xl-9 overflow-y-scroll border">
        <ItemList
          {...props}
          renderCells={(cellStyle) => {
            return loremArray(50, 50).map((_, index) => (
              <li key={index} className="bg-color-yellow-alpha-7" style={cellStyle}>
                <div className="w-md-9 h-md-5 flex-center flex border">{index}</div>
              </li>
            ))
          }}
        />
      </div>
    ),
  }),
}

const Default: StoryObj<typeof ItemList> = {
  tags: ['autodocs', 'controls'],
}

export default meta
export { Default }
