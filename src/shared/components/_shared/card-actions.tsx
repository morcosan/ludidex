import { IconButton } from '@design-system'
import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CheckCheckIcon, Undo2Icon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface ActionsProps {
  editing?: boolean
  mobile?: boolean
  hasChanges?: boolean
  onDiscard?: () => void
  onClose?: () => void
  onSave?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export const CardActions = (props: ActionsProps) => {
  const { editing, mobile, onDiscard, onClose, onSave, onEdit, onDelete } = props
  const { t } = useTranslation()

  return (
    <>
      {/* CLOSE / DISCARD */}
      <IconButton
        tooltip={editing ? t('ds.action.discardChanges') : t('ds.action.close')}
        size="lg"
        floating
        className={cx('absolute! z-20', mobile ? '-top-xs-3 -right-xs-3' : '-top-xs-5 -right-xs-5')}
        onClick={editing ? onDiscard : onClose}
      >
        {editing ? (
          <Undo2Icon aria-hidden className="h-xs-9 w-xs-9" />
        ) : (
          <FontAwesomeIcon icon={faXmark} aria-hidden className="text-size-md" />
        )}
      </IconButton>

      {/* EDIT / SAVE */}
      <IconButton
        tooltip={editing ? t('ds.action.saveChanges') : t('ds.action.edit')}
        variant={editing ? 'primary' : 'default'}
        size="lg"
        floating
        className={cx('top-sm-5 absolute! z-20', mobile ? '-right-xs-3' : '-right-xs-5')}
        onClick={editing ? onSave : onEdit}
      >
        {editing ? (
          <CheckCheckIcon aria-hidden className="size-sm-0 p-px" />
        ) : (
          <FontAwesomeIcon icon={faPenToSquare} aria-hidden className="text-size-md mb-px ml-px" />
        )}
      </IconButton>

      {/* DELETE */}
      {editing && onDelete && (
        <IconButton
          tooltip={t('genshin.action.deleteTeam')}
          variant="caution"
          size="sm"
          floating
          className={cx('translate-x-xs-5 absolute! right-1/2 z-20', mobile ? '-top-xs-3' : '-top-xs-5')}
          onClick={onDelete}
        >
          <FontAwesomeIcon icon={faTrashCan} aria-hidden className="text-size-sm" />
        </IconButton>
      )}
    </>
  )
}
