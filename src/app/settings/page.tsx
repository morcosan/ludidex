import { Breadcrumb, SearchField } from '@app-shared/components'
import { Button, ScrollArea, TextHighlight } from '@design-system'
import { type ParseKeys } from 'i18next'
import { type ComponentType, useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useOutletContext, useSearchParams } from 'react-router'
import { type SectionProps } from './_partials/types'
import { useSearchMap } from './_partials/use-search-map'
import { DataSection } from './_sections/data-section'
import { PrefsSection } from './_sections/prefs-section'

interface SettingSection {
  id: string
  labelKey: ParseKeys
  component: ComponentType<SectionProps>
}

export default function Page() {
  const { t } = useTranslation()
  const { navbarRef } = useOutletContext<{ navbarRef: HTMLElement | null }>()
  const searchMap = useSearchMap()
  const { hash } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [keyword, setKeyword] = useState(searchParams.get('search') ?? '')
  const isMobile = Boolean(navbarRef)

  const handleSearchChange = useCallback(
    (value: string) => {
      setKeyword(value)
      setSearchParams((params) => {
        if (value) params.set('search', value)
        else params.delete('search')
        return params
      })
    },
    [setSearchParams],
  )

  useEffect(() => {
    setKeyword(searchParams.get('search') ?? '')
  }, [searchParams])

  const sections: SettingSection[] = [
    { id: 'prefs', labelKey: 'general.label.preferences', component: PrefsSection },
    { id: 'data', labelKey: 'general.label.dataExportImport', component: DataSection },
  ]
  const keywords = keyword.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  const activeSections = sections.filter(
    ({ id }) =>
      keywords.length === 0 ||
      searchMap[id]?.some((text) => keywords.some((word) => text.toLocaleLowerCase().includes(word))),
  )

  useEffect(() => {
    const sectionId = hash.replace(/^#/, '')
    if (!sectionId) return
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  return (
    <div className="flex h-full">
      {/* LEFT SIDE */}
      {!isMobile && (
        <nav className="w-lg-1 gap-xs-2 mx-xs-9 flex flex-col">
          {sections.map(({ id, labelKey }) => (
            <Button
              key={id}
              linkHref={`${searchParams.size ? `?${searchParams.toString()}` : ''}#${id}`}
              variant="menu-default"
              size="lg"
              state={activeSections.some((section) => section.id === id) ? 'active' : 'disabled'}
            >
              {t(labelKey)}
            </Button>
          ))}
        </nav>
      )}

      {/* RIGHT SIDE */}
      <div className={cx('flex h-full min-w-0 flex-1 flex-col', isMobile && 'p-xs-6')}>
        {/* HEADER */}
        <div className="max-w-xxl-0 mx-auto w-full">
          <div className="gap-xs-5 flex flex-col">
            <SearchField
              id={'settings-search'}
              value={keyword}
              label={t('general.action.searchSettings')}
              size="md"
              className="w-full"
              onChange={handleSearchChange}
            />
            <h1 className="flex">
              <Breadcrumb first>{t('general.label.settings')}</Breadcrumb>
              {keyword && <Breadcrumb>{t('general.format.withSearch', { keyword })}</Breadcrumb>}
            </h1>
          </div>
        </div>

        {/* SECTIONS */}
        <ScrollArea className="mt-sm-2 flex-1">
          <div className="max-w-xxl-0 px-xs-1 gap-sm-0 mx-auto flex w-full flex-col">
            {activeSections.map(({ component: Section, id, labelKey }) => (
              <Section
                key={id}
                id={id}
                title={<TextHighlight text={t(labelKey)} keyword={keyword} />}
                keyword={keyword}
                className="min-h-lg-0"
                classNames={{ label: 'min-w-md-5' }}
              />
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
