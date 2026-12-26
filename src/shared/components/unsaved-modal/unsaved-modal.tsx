import { Button, CSS__ABSOLUTE_CENTER, Modal, useThemeService } from '@design-system'
import { type CSSObject } from '@emotion/react'
import { HandRaisedIcon } from '@heroicons/react/24/solid'
import { BanIcon, MoveRightIcon } from 'lucide-react'
import { type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

export interface UnsavedOwner {
  avatar: ReactNode
  title: string
  subtitle: string
}

export interface UnsavedChange {
  label: string
  oldValue: unknown
  newValue: unknown
}

export interface UnsavedModalProps {
  opened: boolean
  owner: UnsavedOwner
  changes: UnsavedChange[]
  onCancel?: () => void
  onDiscard?: () => void
  onSave?: () => void
}

export const UnsavedModal = (props: UnsavedModalProps) => {
  const { opened, owner, changes, onCancel, onDiscard, onSave } = props
  const { tokens } = useThemeService()
  const { t } = useTranslation()
  const currChanges = formatChanges(changes)

  const banCss: CSSObject = {
    ...CSS__ABSOLUTE_CENTER,
    width: '80px',
    height: '80px',
    fill: tokens.color['red-1'],
    stroke: tokens.color['red-9'],
    strokeWidth: 1.6,
  }
  const handCss: CSSObject = {
    ...CSS__ABSOLUTE_CENTER,
    width: '45px',
    height: '45px',
    fill: tokens.color['white-alpha-15'],
    overflow: 'visible',
    paintOrder: 'stroke',
  }

  const thClass = cx('pb-xs-5 font-weight-md text-size-xs text-color-text-subtle text-left tracking-wider uppercase')
  const tdClass = cx('py-xs-3 pr-xs-5 last:pr-0')

  return (
    <Modal
      opened={opened}
      title={
        <>
          {/* HAND ICON */}
          <span className="top-sm-1 left-xs-5 absolute" aria-hidden>
            <BanIcon css={banCss} />
            <HandRaisedIcon css={handCss} className="stroke-color-white stroke-[3.5]" />
            <HandRaisedIcon css={handCss} className="stroke-color-button-caution-text stroke-2" />
          </span>

          <span className="gap-x-sm-5 flex w-full items-center">
            {/* TITLE */}
            <span className="ml-sm-3 gap-xs-0 flex flex-col">
              <span className="text-size-xl text-color-button-caution-text font-weight-xl">
                {t('general.notice.holdOn')}
              </span>
              <span className="text-size-md font-weight-md">{t('general.notice.unsavedChanges')}</span>
            </span>

            {/* FOR */}
            <span className="text-size-xs text-color-text-placeholder font-weight-sm lowercase">
              {t('general.label.for')}:
            </span>

            {/* OWNER */}
            <span className="gap-xs-2 flex min-w-0 flex-1 items-center">
              <span className="h-sm-3">{owner.avatar}</span>
              <span className="gap-xs-1 flex min-w-0 flex-col pt-px leading-1">
                <span className="text-size-md font-weight-lg truncate">{owner.title}</span>
                <span className="text-size-xs font-weight-sm text-color-text-subtle truncate">{owner.subtitle}</span>
              </span>
            </span>
          </span>
        </>
      }
      width="md"
      zIndex={tokens.zIndex['max']}
      actions={
        <>
          <Button variant="caution" onClick={onDiscard}>
            {t('ds.action.discardChanges')}
          </Button>
          <Button variant="primary" onClick={onSave}>
            {t('ds.action.saveChanges')}
          </Button>
        </>
      }
      classNames={{ body: 'min-h-lg-1!' }}
      data-unsaved-modal
      onClose={onCancel}
    >
      <table className="my-xs-7 w-full table-fixed">
        <thead>
          <tr className="border-color-border-subtle border-b">
            <th className="w-md-9" />
            <th className={thClass}>{t('general.label.original')}</th>
            <th className="w-md-1" />
            <th className={thClass}>{t('general.label.modified')}</th>
          </tr>
        </thead>
        <tbody className="divide-color-border-subtle text-size-sm divide-y">
          {currChanges.map((change) => (
            <tr key={change.label} className="align-top wrap-break-word whitespace-pre-wrap">
              <td className={tdClass}>{change.label}</td>
              <td className={tdClass}>{change.oldValue}</td>
              <td className={tdClass}>
                <span className="flex h-lh items-center">
                  <MoveRightIcon
                    strokeWidth={3}
                    aria-hidden
                    className="size-xs-6 min-w-xs-6 text-color-success-card-text"
                  />
                </span>
              </td>
              <td className={tdClass}>{change.newValue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Modal>
  )
}

// UTILS ======================================================================

const formatChanges = (changes: UnsavedChange[]) => {
  return changes
    .map(({ label, oldValue, newValue }) => ({
      label,
      oldValue: formatValue(oldValue),
      newValue: formatValue(newValue),
    }))
    .filter(({ oldValue, newValue }) => oldValue !== newValue)
}

const formatValue = (value: unknown): string => {
  if (value === null || value === undefined) return '--'
  if (Array.isArray(value)) return value.length ? value.join(', ') : '--'
  const text = String(value)
  return text.trim() ? text : '--'
}
