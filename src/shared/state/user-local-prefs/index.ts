import { z } from 'zod'

const ItemSizeSchema = z.enum(['sm', 'md', 'lg'])
const CharacterSortingSchema = z.enum(['name', 'level', 'const', 'rating', 'status'])
const CharacterLabelKeySchema = z.enum([
  'rating',
  'status',
  'level',
  'const',
  'hp',
  'atk',
  'def',
  'em',
  'er',
  'critRate',
  'critDmg',
])
const UserLocalPrefsSchema = z.object({
  charSorting: CharacterSortingSchema.default('name'),
  charItemSize: ItemSizeSchema.default('md'),
  charLabelTop: CharacterLabelKeySchema.nullable().default(null),
  charLabelBottom: CharacterLabelKeySchema.nullable().default(null),
  teamItemSize: ItemSizeSchema.default('md'),
})

export { CharacterLabelKeySchema, CharacterSortingSchema, ItemSizeSchema, UserLocalPrefsSchema }
