import { faPenToSquare } from '@fortawesome/free-regular-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CheckCheckIcon, ChevronsUpIcon, Undo2Icon } from 'lucide-react'
import { type MouseEvent, useId } from 'react'
import { useI18nService } from '../../services/i18n-service'
import { ReactPortal } from '../../utilities/react-portal'
import { useDataProps } from '../../utilities/react-utils'
import { Button } from '../button/button'
import { IconButton } from '../icon-button/icon-button'
import { type ModalProps } from './_types'
import { useEvents } from './_use-events'
import { useStyles } from './_use-styles'

export type { ModalProps, ModalWidth } from './_types'

/** Basic modal component */
export const Modal = (props: ModalProps) => {
  const {
    actions,
    children,
    classNames,
    editable,
    editing,
    footer,
    height = 'fit',
    sheetBody,
    sheetLabel,
    title,
    width = 'md',
    noClose,
    noDismiss,
    onClose,
    onDiscard,
    onEdit,
    onSave,
  } = props
  const { translate } = useI18nService()
  const { focusTrap1Ref, focusTrap2Ref, isMounted, isSheetOpen, isVisible, modalRef, stackIndex, setIsSheetOpen } =
    useEvents({ ...props, width, height })
  const {
    actionsCss,
    clickGuardCss,
    footerCss,
    headerCss,
    iconButtonsCss,
    modalBodyCss,
    modalCardCss,
    modalRootCss,
    overlayCss,
    rootCss,
    sheetBodyCss,
    sheetCardCss,
    sheetClipCss,
    sheetDockCss,
    sheetHandleCss,
    sheetRootCss,
  } = useStyles({ ...props, height, width, isVisible, isSheetOpen, stackIndex })
  const dataProps = useDataProps(props)
  const modalId = useId()

  const handleClickOutsideSheet = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    setIsSheetOpen(false)
  }

  const sheetIcon = (
    <ChevronsUpIcon
      strokeWidth={1.7}
      aria-hidden
      className="size-xs-6"
      style={{ transform: isSheetOpen ? 'rotate(180deg)' : undefined }}
    />
  )

  return (
    <ReactPortal>
      <div css={rootCss} {...dataProps}>
        {/* OVERLAY */}
        <div css={overlayCss} onClick={() => !noDismiss && onClose?.()} />

        {/* FOCUS TRAP */}
        <div ref={focusTrap1Ref} tabIndex={0} aria-hidden="true" />

        {/* MODAL ROOT */}
        <div css={modalRootCss}>
          {/* CLICK GUARD */}
          <div css={clickGuardCss} />

          {/* MODAL CARD */}
          <section
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalId}
            tabIndex={-1}
            css={modalCardCss}
          >
            {isMounted && (
              <>
                {/* TITLE */}
                <h1 id={modalId} css={headerCss}>
                  {title}
                </h1>

                {/* EDIT / SAVE BUTTON */}
                <div css={iconButtonsCss}>
                  {editable && (
                    <IconButton
                      tooltip={editing ? translate('ds.action.saveChanges') : translate('ds.action.edit')}
                      variant={editing ? 'primary' : 'default'}
                      size="lg"
                      floating
                      onClick={editing ? onSave : onEdit}
                    >
                      {editing ? (
                        <CheckCheckIcon aria-hidden className="size-sm-0 p-px" />
                      ) : (
                        <FontAwesomeIcon icon={faPenToSquare} aria-hidden className="text-size-md mb-px ml-px" />
                      )}
                    </IconButton>
                  )}

                  {/* CLOSE / DISCARD BUTTON */}
                  {!noClose && (
                    <IconButton
                      tooltip={editing ? translate('ds.action.discardChanges') : translate('ds.action.close')}
                      size="lg"
                      floating
                      onClick={editing ? onDiscard : onClose}
                    >
                      {editing ? (
                        <Undo2Icon aria-hidden className="size-xs-9" />
                      ) : (
                        <FontAwesomeIcon icon={faXmark} aria-hidden className="text-size-md" />
                      )}
                    </IconButton>
                  )}
                </div>

                {/* BODY */}
                <div css={modalBodyCss} className={classNames?.body}>
                  {children}
                </div>

                {/* FOOTER */}
                <div css={footerCss}>
                  {footer}

                  <div css={actionsCss}>
                    {!noClose && (
                      <Button variant="optional" size="md" onClick={onClose}>
                        {translate('ds.action.close')}
                      </Button>
                    )}
                    {actions}
                  </div>
                </div>

                {/* SHEET */}
                {sheetLabel && sheetBody && (
                  <>
                    <div css={sheetDockCss}>
                      <Button
                        variant="optional"
                        size="xs"
                        className="w-full"
                        classNames={{ content: 'gap-xs-3' }}
                        onClick={() => setIsSheetOpen((opened) => !opened)}
                      >
                        {sheetIcon}
                        {sheetLabel}
                        {sheetIcon}
                      </Button>
                    </div>
                    <div
                      css={sheetRootCss}
                      aria-hidden={isSheetOpen ? 'false' : 'true'}
                      onClick={handleClickOutsideSheet}
                    >
                      <div css={sheetClipCss}>
                        <div css={sheetCardCss}>
                          <div css={sheetHandleCss} />
                          <div css={sheetBodyCss}>{sheetBody}</div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
          </section>
        </div>

        {/* FOCUS TRAP */}
        <div ref={focusTrap2Ref} tabIndex={0} aria-hidden="true" />
      </div>
    </ReactPortal>
  )
}
