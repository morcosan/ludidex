import { Button } from '@design-system'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { type GenshinTeam } from '../../../state/types'
import { TrialsSummary } from '../../_shared/trials-summary'
import { TrialsModal } from '../../trials-modal/trials-modal'

interface TrialsSectionProps {
  team: GenshinTeam
  unsaved: boolean
  getTeamName: () => string
}

export const TrialsSection = (props: TrialsSectionProps) => {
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
      <TrialsSummary trials={team.trials} variant="section">
        <Button size="xs" state={unsaved ? 'disabled' : 'active'} onClick={handleClickEditTrials}>
          {t('game.action.editDomainTrials')}
        </Button>
      </TrialsSummary>

      <TrialsModal opened={isModalOpen} title={modalTitle} teamId={team.id} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
