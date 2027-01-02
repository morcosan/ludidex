import { type UserData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { EMPTY_USER_DATA } from '@app-shared/state/utils'
import { formatFileSize, getDataSize } from '@app-shared/utils/various'
import { Button, Modal } from '@design-system'
import { ArrowDownRightIcon, ArrowUpRightIcon, EqualIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface DataImportModalProps {
  opened: boolean
  loading: boolean
  importData: UserData | null
  onClose: () => void
  onClosed: () => void
  onConfirm: () => void | Promise<void>
}

export const ImportModal = (props: DataImportModalProps) => {
  const { opened, loading, importData, onClose, onConfirm, onClosed } = props
  const { t } = useTranslation()
  const currentData = useUserDataStore((state) => state.userData) ?? EMPTY_USER_DATA
  const importSummary = importData ? getDataSummary(importData) : null
  const currentSummary = getDataSummary(currentData)

  const thClass = cx(
    'w-md-3 pb-xs-5',
    'font-weight-md text-size-xs text-color-text-subtle text-left tracking-wider uppercase',
  )
  const tdClass = cx('py-xs-2')

  const renderArrow = (diff: number) => {
    if (diff > 0) {
      return <ArrowUpRightIcon strokeWidth={3} aria-hidden className="h-xs-6 text-color-success-card-text" />
    }
    if (diff < 0) {
      return <ArrowDownRightIcon strokeWidth={3} aria-hidden className="h-xs-6 text-color-button-caution-text" />
    }
    return <EqualIcon aria-hidden className="h-xs-6 text-color-text-subtle" />
  }

  return (
    <Modal
      opened={opened}
      title={t('general.label.importData')}
      width="sm"
      actions={
        <Button variant="danger" state={loading ? 'loading' : 'active'} onClick={onConfirm}>
          {t('general.action.replaceData')}
        </Button>
      }
      onClose={onClose}
      onClosed={onClosed}
    >
      {importSummary && (
        <table className="min-w-xl-2 w-full table-fixed">
          <thead>
            <tr className="border-color-border-subtle border-b">
              <th />
              <th className={thClass}>{t('general.label.current')}</th>
              <th className="w-md-0" />
              <th className={thClass}>{t('general.label.uploaded')}</th>
            </tr>
          </thead>
          <tbody className="divide-color-border-subtle divide-y">
            <tr>
              <td className={tdClass}>{t('general.label.dataSize')}</td>
              <td className={tdClass}>{formatFileSize(currentSummary.size)}</td>
              <td className={tdClass}>{renderArrow(importSummary.size - currentSummary.size)}</td>
              <td className={tdClass}>{formatFileSize(importSummary.size)}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.label.dataValues')}</td>
              <td className={tdClass}>{currentSummary.values}</td>
              <td className={tdClass}>{renderArrow(importSummary.values - currentSummary.values)}</td>
              <td className={tdClass}>{importSummary.values}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.format.totalValues', { label: t('general.label.tags') })}</td>
              <td className={tdClass}>{currentSummary.tagValues}</td>
              <td className={tdClass}>{renderArrow(importSummary.tagValues - currentSummary.tagValues)}</td>
              <td className={tdClass}>{importSummary.tagValues}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.format.totalValues', { label: t('general.label.notes') })}</td>
              <td className={tdClass}>{currentSummary.notesValues}</td>
              <td className={tdClass}>{renderArrow(importSummary.notesValues - currentSummary.notesValues)}</td>
              <td className={tdClass}>{importSummary.notesValues}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.format.totalValues', { label: t('general.label.tierLists') })}</td>
              <td className={tdClass}>{currentSummary.tierListValues}</td>
              <td className={tdClass}>{renderArrow(importSummary.tierListValues - currentSummary.tierListValues)}</td>
              <td className={tdClass}>{importSummary.tierListValues}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.format.totalValues', { label: t('general.label.stats') })}</td>
              <td className={tdClass}>{currentSummary.statsValues}</td>
              <td className={tdClass}>{renderArrow(importSummary.statsValues - currentSummary.statsValues)}</td>
              <td className={tdClass}>{importSummary.statsValues}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.format.totalValues', { label: t('genshin.label.bossFights') })}</td>
              <td className={tdClass}>{currentSummary.bossFightValues}</td>
              <td className={tdClass}>{renderArrow(importSummary.bossFightValues - currentSummary.bossFightValues)}</td>
              <td className={tdClass}>{importSummary.bossFightValues}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.format.totalValues', { label: t('genshin.label.domainTrials') })}</td>
              <td className={tdClass}>{currentSummary.domainTrialValues}</td>
              <td className={tdClass}>
                {renderArrow(importSummary.domainTrialValues - currentSummary.domainTrialValues)}
              </td>
              <td className={tdClass}>{importSummary.domainTrialValues}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('genshin.label.uniqueCharacters')}</td>
              <td className={tdClass}>{currentSummary.uniqueChars}</td>
              <td className={tdClass}>{renderArrow(importSummary.uniqueChars - currentSummary.uniqueChars)}</td>
              <td className={tdClass}>{importSummary.uniqueChars}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('genshin.label.uniqueTeams')}</td>
              <td className={tdClass}>{currentSummary.uniqueTeams}</td>
              <td className={tdClass}>{renderArrow(importSummary.uniqueTeams - currentSummary.uniqueTeams)}</td>
              <td className={tdClass}>{importSummary.uniqueTeams}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('genshin.label.uniqueBosses')}</td>
              <td className={tdClass}>{currentSummary.uniqueBosses}</td>
              <td className={tdClass}>{renderArrow(importSummary.uniqueBosses - currentSummary.uniqueBosses)}</td>
              <td className={tdClass}>{importSummary.uniqueBosses}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('genshin.label.uniqueDomains')}</td>
              <td className={tdClass}>{currentSummary.uniqueDomains}</td>
              <td className={tdClass}>{renderArrow(importSummary.uniqueDomains - currentSummary.uniqueDomains)}</td>
              <td className={tdClass}>{importSummary.uniqueDomains}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.label.uniqueTags')}</td>
              <td className={tdClass}>{currentSummary.uniqueTags}</td>
              <td className={tdClass}>{renderArrow(importSummary.uniqueTags - currentSummary.uniqueTags)}</td>
              <td className={tdClass}>{importSummary.uniqueTags}</td>
            </tr>
            <tr>
              <td className={tdClass}>{t('general.label.preferences')}</td>
              <td className={tdClass}>{currentSummary.preferences}</td>
              <td className={tdClass}>{renderArrow(importSummary.preferences - currentSummary.preferences)}</td>
              <td className={tdClass}>{importSummary.preferences}</td>
            </tr>
          </tbody>
        </table>
      )}
    </Modal>
  )
}

// UTILS ======================================================================

const countDataValues = (value: unknown): number => {
  if (value === null || value === undefined) return 0
  if (typeof value !== 'object') return 1
  if (Array.isArray(value)) return value.reduce((count, item) => count + countDataValues(item), 0)
  return Object.values(value).reduce((count, child) => count + countDataValues(child), 0)
}

const getTagValues = (data: UserData): string[] => {
  return [
    ...Object.values(data.genshin?.teams ?? {}).flatMap((team) => team.tags ?? []),
    ...Object.values(data.genshin?.characters ?? {}).flatMap((character) => character?.tags ?? []),
  ].filter(Boolean)
}

const getDataSummary = (data: UserData) => {
  const characters = Object.values(data.genshin?.characters ?? {}).filter((char) => char !== undefined)
  const teams = Object.values(data.genshin?.teams ?? {}).filter((team) => team !== undefined)
  const bosses = Object.values(data.genshin?.bosses ?? {}).filter((boss) => boss !== undefined)
  const domains = Object.values(data.genshin?.domains ?? {}).filter((domain) => domain !== undefined)
  const tagValues = getTagValues(data)

  return {
    size: getDataSize(data),
    values: countDataValues({ genshin: data.genshin }),
    tagValues: tagValues.length,
    notesValues: countDataValues([
      ...characters.map((char) => char.notes),
      ...teams.map((team) => team.notes),
      ...bosses.map((boss) => boss.notes),
      ...domains.map((domain) => domain.notes),
    ]),
    tierListValues: countDataValues([
      ...characters.map((char) => char.tierLists),
      ...teams.map((team) => team.tierLists),
    ]),
    statsValues: countDataValues(characters.map((char) => char.stats)),
    bossFightValues: countDataValues(teams.map((team) => team.bossFights)),
    domainTrialValues: countDataValues(teams.map((team) => team.domainTrials)),
    uniqueChars: characters.filter((char) => countDataValues(char) > 0).length,
    uniqueTeams: teams.length,
    uniqueBosses: bosses.length,
    uniqueDomains: domains.length,
    uniqueTags: new Set(tagValues).size,
    preferences: countDataValues(data.preferences),
  }
}
