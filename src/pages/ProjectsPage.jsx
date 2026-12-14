import { useState } from 'react'
import ProjectFilter from '../components/ProjectFilter.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { projects } from '../data/projects.js'
import { directions } from '../data/directions.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import './ProjectsPage.css'

export default function ProjectsPage() {
  const { language, t } = useLanguage()
  const [direction, setDirection] = useState('all')
  const all = direction === 'all'
  const matches = all ? projects : projects.filter(project => project.direction === direction)
  const pending = all ? [] : projects.filter(project => project.direction == null)
  const selectedDirection = directions.find(item => item.id === direction)
  const en = language === 'en'

  return (
    <main className="ec-page catalogue">
      <header className="catalogue-intro">
        <h1>{en ? 'A day in Bishkek' : 'Один день в Бишкеке'}</h1>
        <p>{en
          ? 'Four Enactus EC student projects, from morning coffee to the last pastries of the day.'
          : 'Четыре проекта студентов Enactus EC — от утреннего кофе до вечерней выпечки.'}</p>
      </header>
      <div className="catalogue-tools">
        <nav aria-label={t('Проекты')}>
          {[...matches, ...pending].map(project => (
            <a key={project.id} href={`#${project.id}`}>{project.wordmark?.join('') || project.name}</a>
          ))}
        </nav>
        <ProjectFilter options={directions} value={direction} onChange={setDirection} />
      </div>
      <div role="status" className={all ? 'ec-sr-only' : 'catalogue-count'}>
        {selectedDirection
          ? `${t(selectedDirection.label)} · ${t('По направлению найдено')}: ${matches.length}`
          : `${t('Всего проектов')}: ${projects.length}`}
      </div>
      {matches.map(project => <ProjectCard key={project.id} project={project} />)}
      {matches.length === 0 && (
        <EmptyState title={t('Проекты пока не добавлены')} description={t('Выберите все направления, чтобы увидеть полный список.')} />
      )}
      {pending.length > 0 && (
        <section aria-labelledby="pending-heading">
          <h2 id="pending-heading">{en ? 'Projects awaiting classification' : 'Направление ещё уточняется'}</h2>
          {pending.map(project => <ProjectCard key={project.id} project={project} />)}
        </section>
      )}
    </main>
  )
}
