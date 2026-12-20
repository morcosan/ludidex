import { type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { type GenshinBoss, type GenshinElementType, type GenshinEnemyWeakness } from '../../../data'
import { CardSection, type SectionItem } from '../../_shared/card-section'
import { ElementLabel } from '../../element-label/element-label'
import { WeaknessLabel } from '../../weakness-label/weakness-label'

interface DetailsSectionProps {
  boss: GenshinBoss
}

export const DetailsSection = ({ boss }: DetailsSectionProps) => {
  const { t } = useTranslation()

  const renderElement = (type: GenshinElementType, shielded?: boolean) => {
    return <ElementLabel key={type} element={type} shielded={shielded} labelPos="left" />
  }

  const renderWeakness = (weakness: GenshinEnemyWeakness) => {
    return <WeaknessLabel key={weakness} weakness={weakness} labelPos="left" />
  }

  const renderList = (list?: ReactNode[]) => {
    return list?.length ? <span className="gap-y-xs-1 flex flex-col items-end">{list}</span> : '--'
  }

  const items: SectionItem[] = [
    {
      key: 'enemyCount',
      label: t('genshin.label.enemies'),
      value: boss.count,
    },
    {
      key: 'movement',
      label: t('genshin.label.movement'),
      value: boss.movement ? t(`genshin.movement.${boss.movement}`) : '--',
    },
    {
      key: 'damageTypes',
      label: t('genshin.label.damage'),
      value: renderList(boss.damageTypes?.map((type) => renderElement(type))),
    },
    {
      key: 'resistTypes',
      label: t('genshin.label.resistance'),
      value: renderList(boss.resistTypes?.map((type) => renderElement(type))),
    },
    {
      key: 'shieldTypes',
      label: t('genshin.label.shield'),
      value: renderList(boss.shieldTypes?.map((type) => renderElement(type, true))),
    },
    {
      key: 'weaknesses',
      label: t('genshin.label.weakness'),
      value: renderList(boss.weaknesses?.map(renderWeakness)),
    },
    {
      key: 'required',
      label: t('genshin.label.required'),
      value: renderList(boss.required?.map(renderWeakness)),
    },
  ]

  return <CardSection title={t('genshin.label.details')} items={items} />
}
