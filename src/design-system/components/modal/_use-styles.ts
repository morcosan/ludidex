import { type CSSObject } from '@emotion/react'
import { useThemeService } from '../../services/theme-service'
import { useViewportService } from '../../services/viewport-service'
import { CSS__FIXED_OVERLAY } from '../../utilities/css-utils'
import { ANIM_TIME, type ModalProps } from './_types'

interface Props extends ModalProps {
  isVisible: boolean
  isSheetOpen: boolean
  stackIndex: number
}

export const useStyles = (props: Props) => {
  const { height, width, zIndex, noDismiss, noFooter, isVisible, isSheetOpen, stackIndex } = props
  const { tokens } = useThemeService()
  const { isViewportMaxMD } = useViewportService()

  const isMobile = isViewportMaxMD
  const canDismiss = !noDismiss && !isMobile
  const cssVars = {
    modalOverlayBgColor: canDismiss ? tokens.color['modal-overlay-subtle'] : tokens.color['modal-overlay-strong'],
    modalOverlayBlur: canDismiss ? `blur(${tokens.blur['subtle']})` : `blur(${tokens.blur['default']})`,
    modalMargin: isMobile ? tokens.spacing['xs-5'] : tokens.spacing['xs-9'],
    modalCardPL: tokens.spacing['xs-9'],
    modalCardPR: tokens.spacing['xs-7'],
    modalCardPY: tokens.spacing['xs-5'],
    modalCardGapY: tokens.spacing['xs-5'],
    modalCardRadius: tokens.radius['lg'],
    modalZIndex: `calc(${zIndex || tokens.zIndex['modal']} + ${stackIndex})`,
    modalWidth: (() => {
      if (width === 'xs') return tokens.spacing['modal-xs']
      if (width === 'sm') return tokens.spacing['modal-sm']
      if (width === 'md') return tokens.spacing['modal-md']
      if (width === 'lg') return tokens.spacing['modal-lg']
      if (width === 'xl') return tokens.spacing['modal-xl']
      if (width === 'xxl') return tokens.spacing['modal-xxl']
      if (width === 'full') return '100%'
      return ''
    })(),
    modalHeight: (() => {
      if (height === 'fit') return 'fit-content'
      if (height === 'full') return '100%'
      return ''
    })(),
    sheetPosBottom: `calc(${tokens.spacing['field-h-xs']} + ${tokens.spacing['xs-0']} + 3px)`,
  }

  const rootCss: CSSObject = {
    ...CSS__FIXED_OVERLAY,
    visibility: isVisible ? 'visible' : 'hidden',
    padding: cssVars.modalMargin,
    zIndex: cssVars.modalZIndex,
    transition: isVisible ? 'none' : `visibility ${ANIM_TIME.HIDE}ms`,
  }
  const overlayCss: CSSObject = {
    ...CSS__FIXED_OVERLAY,
    zIndex: -1,
    backgroundColor: cssVars.modalOverlayBgColor,
    backdropFilter: cssVars.modalOverlayBlur,
    opacity: isVisible ? 1 : 0,
    transition: isVisible ? `opacity ${ANIM_TIME.SHOW}ms ease-out` : `opacity ${ANIM_TIME.HIDE}ms ease-in`,
  }
  const clickGuardCss: CSSObject = {
    position: 'absolute',
    inset: `calc(-1 * ${tokens.spacing['xs-6']})`,
    zIndex: -1,
    borderRadius: cssVars.modalCardRadius,
  }
  const modalRootCss: CSSObject = {
    position: 'relative',
    display: 'flex',
    width: '100%',
    maxWidth: cssVars.modalWidth,
    height: cssVars.modalHeight,
    minHeight: 0,
    maxHeight: '100%',
    margin: `0 auto`,
    transform: isVisible ? 'translateY(0)' : `translateY(calc(-2 * ${cssVars.modalMargin}))`,
    opacity: isVisible ? 1 : 0,
    transition: isVisible
      ? `transform ${ANIM_TIME.SHOW}ms ease-out, opacity ${ANIM_TIME.SHOW}ms ease-out`
      : `transform ${ANIM_TIME.HIDE}ms ease-in, opacity ${ANIM_TIME.HIDE}ms ease-in`,
  }
  const modalCardCss: CSSObject = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    padding: cssVars.modalCardPY,
    paddingLeft: cssVars.modalCardPL,
    paddingRight: cssVars.modalCardPR,
    border: `1px solid ${tokens.color['border-shadow']}`,
    borderRadius: cssVars.modalCardRadius,
    backgroundColor: tokens.color['bg-sheet'],
    boxShadow: tokens.shadow['md'],
    color: tokens.color['text-default'],
  }
  const modalBodyCss: CSSObject = {
    flex: '1 1 0%',
    minHeight: 0,
    marginTop: cssVars.modalCardGapY,
    marginLeft: `calc(-1 * ${cssVars.modalCardPL})`,
    marginRight: `calc(-1 * ${cssVars.modalCardPR})`,
    padding: `${tokens.spacing['a11y-padding']} 0`,
    paddingLeft: cssVars.modalCardPL,
    paddingRight: `calc(${cssVars.modalCardPR} - ${tokens.spacing['scrollbar-w']})`,
    overflowY: 'scroll',
  }
  const headerCss: CSSObject = {
    display: 'flex',
    alignItems: 'center',
    minHeight: tokens.spacing['field-h-md'],
    marginRight: tokens.spacing['field-h-md'],
    fontSize: tokens.fontSize['lg'],
    fontWeight: tokens.fontWeight['lg'],
    lineHeight: 1,
  }
  const footerCss: CSSObject = {
    display: noFooter ? 'none' : 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: cssVars.modalCardGapY,
    marginBottom: cssVars.modalCardGapY,
  }
  const actionsCss: CSSObject = {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacing['xs-9'],
    marginLeft: 'auto',
  }
  const iconButtonsCss: CSSObject = {
    position: 'absolute',
    top: `calc(-1 * ${tokens.spacing[isMobile ? 'xs-4' : 'xs-5']})`,
    right: `calc(-1 * ${tokens.spacing[isMobile ? 'xs-4' : 'xs-5']})`,
    display: 'flex',
    alignItems: 'center',
    gap: isMobile ? tokens.spacing['xs-9'] : tokens.spacing['xs-7'],
    zIndex: tokens.zIndex['lv2'],
  }
  const sheetDockCss: CSSObject = {
    paddingTop: tokens.spacing['xs-0'],
    marginBottom: `calc(-1 * ${cssVars.modalCardPY})`,
    marginLeft: `calc(-1 * ${cssVars.modalCardPL} + ${tokens.spacing['xs-1']})`,
    marginRight: `calc(-1 * ${cssVars.modalCardPR} + ${tokens.spacing['xs-1']})`,
    borderTop: `1px solid ${tokens.color['border-subtle']}`,
  }
  const sheetRootCss: CSSObject = {
    position: 'absolute',
    inset: 0,
    bottom: cssVars.sheetPosBottom,
    borderTopLeftRadius: cssVars.modalCardRadius,
    borderTopRightRadius: cssVars.modalCardRadius,
    pointerEvents: isSheetOpen ? 'auto' : 'none',
    zIndex: tokens.zIndex['lv1'],
    '&::before': {
      position: 'absolute',
      inset: '-1px',
      content: '""',
      borderRadius: 'inherit',
      backgroundColor: tokens.color['black-alpha-3'],
      backdropFilter: isSheetOpen ? `blur(${tokens.blur['xs']})` : undefined,
      opacity: isSheetOpen ? 1 : 0,
      pointerEvents: 'none',
      transition: isSheetOpen ? `opacity ${ANIM_TIME.SHOW}ms ease-out` : `opacity ${ANIM_TIME.HIDE}ms ease-in`,
    },
  }
  const sheetClipCss: CSSObject = {
    position: 'absolute',
    inset: 0,
    top: tokens.spacing['md-7'],
    overflow: 'hidden',
  }
  const sheetCardCss: CSSObject = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    height: '100%',
    border: `1px solid ${tokens.color['border-subtle']}`,
    borderBottom: 'none',
    borderTopLeftRadius: tokens.radius['xl'],
    borderTopRightRadius: tokens.radius['xl'],
    backgroundColor: tokens.color['bg-sheet'],
    transform: isSheetOpen ? 'translateY(0)' : 'translateY(100%)',
    transition: isSheetOpen ? `transform ${ANIM_TIME.SHOW}ms ease-out` : `transform ${ANIM_TIME.HIDE}ms ease-in`,
  }
  const sheetBodyCss: CSSObject = {
    height: '100%',
    padding: `${tokens.spacing['a11y-padding']} 0`,
    paddingLeft: cssVars.modalCardPL,
    paddingRight: cssVars.modalCardPR,
    overflowY: 'scroll',
  }
  const sheetHandleCss: CSSObject = {
    width: tokens.spacing['sm-7'],
    height: tokens.spacing['xs-1'],
    marginTop: tokens.spacing['xs-4'],
    marginBottom: tokens.spacing['xs-1'],
    borderRadius: tokens.radius['max'],
    background: tokens.color['grey-5'],
  }

  return {
    actionsCss,
    clickGuardCss,
    cssVars,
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
  }
}
