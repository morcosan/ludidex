import { Feedback } from '@dnd-kit/dom'
import { DragDropProvider, KeyboardSensor, PointerSensor } from '@dnd-kit/react'
import { type ComponentProps } from 'react'
import { type Filters } from '../components/_shared/use-filters'

type DndPlugin = ComponentProps<typeof DragDropProvider>['plugins']

// Allow drag inside buttons
const DND_SENSORS = [PointerSensor.configure({ preventActivation: () => false }), KeyboardSensor]

// Disable drop animation
const DND_NO_ANIM_PLUGIN: DndPlugin = (defaults) => [...defaults, Feedback.configure({ dropAnimation: null })]

const getDateAsYYYYMMDD = (date: Date): string => {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

const getTimeAsHHMMSS = (date: Date): string => {
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((value) => String(value).padStart(2, '0'))
    .join('-')
}

const getDataSize = (data: object): number => {
  return new TextEncoder().encode(JSON.stringify(data)).byteLength
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}

const isPathUnderSegment = (pathname: string, segment: string): boolean => {
  return pathname === `/${segment}` || pathname.startsWith(`/${segment}/`)
}

const withAlpha = (color: string, opacity: number) => `color-mix(in srgb, ${color} ${opacity * 100}%, transparent)`

const formatInteger = (value: number, compact = false) => {
  const formatFn = compact ? new Intl.NumberFormat('en-US', { notation: 'compact' }) : new Intl.NumberFormat('en-US')
  return formatFn.format(Math.floor(value))
}

const formatPercent = (value: number, compact = false) => `${formatInteger(value, compact)}%`

const formatTime = (value?: number) => {
  if (value === undefined) return undefined
  if (!Number.isFinite(value) || value < 0) return String(value)

  const hours = Math.floor(value / 3600)
  const minutes = Math.floor((value % 3600) / 60)
  const seconds = Math.floor(value % 60)
    .toString()
    .padStart(2, '0')

  if (hours > 0) return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds}`
  return `${minutes.toString().padStart(2, '0')}:${seconds}`
}

// TODO: this needs unit testing
const parseTime = (value: string) => {
  const trimmed = value.trim()
  if (!trimmed) return undefined

  const parts = (trimmed.match(/\d+/g) ?? []).map(Number)
  const hasPrefix = /^\D/.test(trimmed)
  const hasSuffix = /\D$/.test(trimmed)
  if (hasPrefix) parts.unshift(0)
  if (hasSuffix) parts.push(0)
  if (!parts.length || parts.length > 3) return undefined

  const [hh, mm, ss] = parts.length === 1 ? [0, 0, parts[0]] : parts.length === 2 ? [0, parts[0], parts[1]] : parts
  const time = hh * 3600 + mm * 60 + ss

  return Number.isFinite(time) ? time : undefined
}

const roundValue = (value: number, direction: 'up' | 'down', step: number) => {
  const round = direction === 'up' ? Math.ceil : Math.floor
  return round(value / step) * step
}

const listHasValue = <T>(list?: T[], value?: T) => {
  return !list?.length || (value !== undefined && list.includes(value))
}
const listHasSearch = (list?: string[], search?: string) => {
  return !search || list?.some((item) => item.toLocaleLowerCase().includes(search))
}

const sortByName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name)

const countFilters = (filters: Filters) => {
  return (
    (filters.elements?.length ?? 0) +
    (filters.nations?.length ?? 0) +
    (filters.charStatuses?.length ?? 0) +
    (filters.weaponTypes?.length ?? 0) +
    (filters.domainTypes?.length ?? 0) +
    (filters.bossTypes?.length ?? 0) +
    (filters.teamSizes?.length ?? 0) +
    (filters.trialStatuses?.length ?? 0) +
    (filters.tags?.length ?? 0)
  )
}

const toNumber = (value: string) => {
  if (!value.trim()) return undefined
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

const parseUserInput = (value: string) => {
  return value
    .normalize('NFC')
    .replace(/[\p{Cf}\p{Cc}]/gu, (c) => (/\s/.test(c) ? ' ' : ''))
    .replace(/\s+/g, ' ')
    .trim()
}

export {
  countFilters,
  DND_NO_ANIM_PLUGIN,
  DND_SENSORS,
  formatFileSize,
  formatInteger,
  formatPercent,
  formatTime,
  getDataSize,
  getDateAsYYYYMMDD,
  getTimeAsHHMMSS,
  isPathUnderSegment,
  listHasSearch,
  listHasValue,
  parseTime,
  parseUserInput,
  roundValue,
  sortByName,
  toNumber,
  withAlpha,
}
