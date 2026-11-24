import PageHero from '../components/PageHero.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectFilter from '../components/ProjectFilter.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { projects } from '../data/projects.js'
import { directions } from '../data/directions.js'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function ProjectsPage() {
  const { t } = useLanguage()
  const [direction, setDirection] = useState('all')
  const selectedDirection = directions.find(item => item.id === direction)
  const filteredProjects = projects.filter(project => project.direction === direction)
  const unassignedProjects = projects.filter(project => project.direction === null)
  const visibleProjects = direction === 'all' ? projects : unassignedProjects

  return (
    <main>
      <PageHero title="Проекты" intro="EcoBrew и EasyGO" /><div className="ec-page ec-page-content">
      <ProjectFilter options={directions} value={direction} onChange={setDirection} />
      <div aria-live="polite" aria-atomic="true" className="ec-sr-only">
        {direction === 'all' ? `${t('Всего проектов')}: ${projects.length}` : `${t('По направлению найдено')}: ${filteredProjects.length}. ${t('Без подтверждённого направления')}: ${unassignedProjects.length}`}
      </div>
      {direction !== 'all' && (
        <RevealSection aria-labelledby="filtered-projects">
          <SectionTitle title={<span id="filtered-projects">{selectedDirection.label}</span>} />
          {filteredProjects.length
            ? <div className="ec-grid ec-projects-grid">{filteredProjects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
            : <EmptyState title={t('Проекты пока не добавлены')} description={t('Направления проектов уточняются. Проекты без направления доступны ниже.')} />}
        </RevealSection>
      )}
      <RevealSection aria-labelledby="all-projects">
        <SectionTitle title={<span id="all-projects">{t('Все проекты')}</span>}
          description={direction === 'all' ? undefined : t('Проекты, направление которых ещё уточняется.')} />
        {visibleProjects.length
          ? <div className="ec-grid ec-projects-grid">{visibleProjects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
          : <EmptyState title={t('Проектов без направления нет')} description={t('Выберите все направления, чтобы увидеть полный список.')} />}
      </RevealSection>
    </div></main>
  )
}
