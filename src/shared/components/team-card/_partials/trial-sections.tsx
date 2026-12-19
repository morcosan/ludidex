import { Button } from '@design-system'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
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
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalTitle, setModalTitle] = useState('')

  const handleClickEditTrials = () => {
    setModalTitle(getTeamName())
    setIsModalOpen(true)
  }

  return (
    <>
      <TrialsSummary trials={team.domainTrials} variant="section">
        <Button size="xs" state={unsaved ? 'disabled' : 'active'} onClick={handleClickEditTrials}>
          {t('genshin.action.editDomainTrials')}
        </Button>
      </TrialsSummary>

      <TrialModal
        type="domain"
        opened={isModalOpen}
        title={modalTitle}
        teamId={team.id}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}
