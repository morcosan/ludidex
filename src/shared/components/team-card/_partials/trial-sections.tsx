import { Button } from '@design-system'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { type TrialType } from '../../../data'
import { type TeamData } from '../../../state/types'
import { TrialsSummary } from '../../_shared/trials-summary'
import { TrialModal } from '../../trial-modal/trial-modal'

interface TrialsSectionProps {
  team: TeamData
  unsaved: boolean
  getTeamName: () => string
}

export const TrialSections = (props: TrialsSectionProps) => {
  const { team, unsaved, getTeamName } = props
  const { t } = useTranslation()
  const [isBossModalOpen, setIsBossModalOpen] = useState(false)
  const [isDomainModalOpen, setIsDomainModalOpen] = useState(false)
  const [modalTitle, setModalTitle] = useState('')

  const handleClickEditTrials = (type: TrialType) => {
    setModalTitle(getTeamName())
    type === 'domain' ? setIsDomainModalOpen(true) : setIsBossModalOpen(true)
  }

  return (
    <>
      <TrialsSummary type="boss" trials={team.bossFights} variant="section">
        <Button size="xs" state={unsaved ? 'disabled' : 'active'} onClick={() => handleClickEditTrials('boss')}>
          {t('genshin.action.editBossFights')}
        </Button>
      </TrialsSummary>

      <TrialsSummary type="domain" trials={team.domainTrials} variant="section">
        <Button size="xs" state={unsaved ? 'disabled' : 'active'} onClick={() => handleClickEditTrials('domain')}>
          {t('genshin.action.editDomainTrials')}
        </Button>
      </TrialsSummary>

      <TrialModal
        type="boss"
        opened={isBossModalOpen}
        title={modalTitle}
        teamId={team.id}
        onClose={() => setIsBossModalOpen(false)}
      />

      <TrialModal
        type="domain"
        opened={isDomainModalOpen}
        title={modalTitle}
        teamId={team.id}
        onClose={() => setIsDomainModalOpen(false)}
      />
    </>
  )
}
