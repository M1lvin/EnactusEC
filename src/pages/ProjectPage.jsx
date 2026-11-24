import PageHero from '../components/PageHero.jsx'
import { Link, useParams } from 'react-router-dom'
import TodoNotice from '../components/TodoNotice.jsx'
import { projects } from '../data/projects.js'
import { directions } from '../data/directions.js'
import './ProjectPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

function DetailSection({ id, title, value, todo }) {
  return (
    <section className="ec-project-detail-section" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {value ? <p>{value}</p> : <TodoNotice>{todo}</TodoNotice>}
    </section>
  )
}

export default function ProjectPage() {
  const { t } = useLanguage()
  const { id } = useParams()
  const project = projects.find(item => item.id === id)

  if (!project) return (
    <main><PageHero title="Проект не найден" /><div className="ec-page ec-page-content"><Link className="ec-project-back" to="/projects">К списку проектов</Link></div>
    </main>
  )

  const direction = directions.find(item => item.id === project.direction)

  return (
    <main>
      <PageHero title={project.name} intro={project.exhibition} /><div className="ec-page ec-page-content">
      <Link className="ec-project-back" to="/projects">{t('Все проекты')}</Link>
      <div className="ec-project-media">
        {project.image ? <img className="ec-project-detail-image" src={project.image} alt={project.name} /> : <TodoNotice>{t('TODO: фото проекта. Скоро.')}</TodoNotice>}
      </div>
      <DetailSection id="project-direction" title={t('Направление')} value={t(direction?.label || project.direction)} todo={t('TODO: направление проекта уточняется у команды.')} />
      {direction?.todo && <TodoNotice>{t('TODO: подтвердить направление у клуба.')}</TodoNotice>}
      <DetailSection id="project-description" title={t('Описание')} value={t(project.description)} todo={t('TODO: описание проекта готовится.')} />
      <DetailSection id="project-problem" title={t('Проблема')} value={project.problem} todo={t('TODO: описание проблемы уточняется у команды.')} />
      <DetailSection id="project-solution" title={t('Решение')} value={project.solution} todo={t('TODO: решение уточняется у команды.')} />
      <DetailSection id="project-result" title={t('Результат')} value={project.result} todo={t('TODO: результат уточняется у команды.')} />
      <section className="ec-project-detail-section" aria-labelledby="project-features">
        <div className="ec-project-detail-heading"><h2 id="project-features">{t('Функции')}</h2>{project.statusNote && <span className="ec-badge">{t('В разработке')}</span>}</div>
        {project.statusNote && <p>{t(project.statusNote)}</p>}
        {project.features?.length ? <ul>{project.features.map(feature => <li key={feature.id}>{t(feature.label)}</li>)}</ul> : <TodoNotice>{t('TODO: список функций уточняется у команды.')}</TodoNotice>}
      </section>
    </div></main>
  )
}
