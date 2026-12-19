import { Button } from '@design-system'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { type TeamData } from '../../../state/types'
import { TrialsSummary } from '../../_shared/trials-summary'
import { TrialModal, type TrialsModalType } from '../../trial-modal/trial-modal'

interface TrialsSectionProps {
  team: TeamData
  unsaved: boolean
  getTeamName: () => string
}

export const TrialSections = (props: TrialsSectionProps) => {
  const { team, unsaved, getTeamName } = props
  const { t } = useTranslation()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalTitle, setModalTitle] = useState('')
  const [modalType, setModalType] = useState<TrialsModalType>('domain')

  const handleClickEditTrials = (type: TrialsModalType) => {
    setModalType(type)
    setModalTitle(getTeamName())
    setIsModalOpen(true)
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
        type={modalType}
        opened={isModalOpen}
        title={modalTitle}
        teamId={team.id}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}
