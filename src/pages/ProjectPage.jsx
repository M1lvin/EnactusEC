import PageHero from '../components/PageHero.jsx'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import EasyGoPage from './EasyGoPage.jsx'
import EcoBrewPage from './EcoBrewPage.jsx'
import KeepoPage from './KeepoPage.jsx'
import SaktaPage from './SaktaPage.jsx'
import { Link, useParams } from 'react-router-dom'
import TodoNotice from '../components/TodoNotice.jsx'
import { projects } from '../data/projects.js'
import { directions } from '../data/directions.js'
import './ProjectPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

const draftFields = [
  { key: 'description', title: 'Описание', placeholder: 'TODO: описание проекта готовится.' },
  { key: 'problem', title: 'Проблема', placeholder: 'TODO: описание проблемы уточняется у команды.' },
  { key: 'solution', title: 'Решение', placeholder: 'TODO: решение уточняется у команды.' },
]

function DetailSection({ id, title, inDevelopment, children }) {
  const { t } = useLanguage()
  return (
    <section className="ec-project-detail-section" aria-labelledby={id}>
      <div className="ec-project-detail-heading">
        <h2 id={id}>{t(title)}</h2>
        {inDevelopment && <span className="ec-badge">{t('В разработке')}</span>}
      </div>
      <div className="ec-project-detail-copy">{children}</div>
    </section>
  )
}

export default function ProjectPage() {
  const { t } = useLanguage()
  const { id } = useParams()
  const project = projects.find(item => item.id === id)

  if (!project) return (
    <main><PageHero title="Проект не найден" /><div className="ec-page ec-page-content"><Link className="ec-project-back" to="/projects">{t('К списку проектов')}</Link></div>
    </main>
  )

  if (project.id === 'easygo') return <EasyGoPage project={project} />
  if (project.id === 'sakta') return <SaktaPage project={project} />
  if (project.id === 'ecobrew') return <EcoBrewPage project={project} />
  if (project.id === 'keepo') return <KeepoPage project={project} />

  const direction = directions.find(item => item.id === project.direction)
  const { features = [] } = project
  const inDevelopment = Boolean(project.statusNote)

  return (
    <main>
      <PageHero
        title={project.name}
        titleIcon={<ProjectLogo src={project.logo} loading="eager" />}
        intro={project.exhibition}
      />
      <div className="ec-page ec-page-content">
        <Link className="ec-project-back" to="/projects">{t('Все проекты')}</Link>
        {(project.image || project.todo) && (
          <div className="ec-project-media">
            {project.image
              ? <img className="ec-project-detail-image" src={project.image} alt={t(project.imageAlt || project.name)} />
              : <TodoNotice>{t('TODO: фото проекта. Скоро.')}</TodoNotice>}
          </div>
        )}
        {(direction || project.todo) && (
          <DetailSection id="project-direction" title="Направление">
            {direction
              ? <p>{t(direction.label)}</p>
              : <TodoNotice>{t('TODO: направление проекта уточняется у команды.')}</TodoNotice>}
            {direction?.todo && <TodoNotice>{t('TODO: подтвердить направление у клуба.')}</TodoNotice>}
          </DetailSection>
        )}
        {project.todo ? draftFields.map(({ key, title, placeholder }) => (
          <DetailSection key={key} id={`project-${key}`} title={title}>
            {project[key] ? <p>{t(project[key])}</p> : <TodoNotice>{t(placeholder)}</TodoNotice>}
          </DetailSection>
        )) : (
          <DetailSection id="project-description" title="О проекте">
            {project.statusNote && <p>{t(project.statusNote)}</p>}
            <p>{t(project.solution || project.description)}</p>
            {project.problem && <p>{t(project.problem)}</p>}
          </DetailSection>
        )}
        {(project.result || project.todo) && (
          <DetailSection id="project-result" title="Результат">
            {project.result ? <p>{t(project.result)}</p> : <TodoNotice>{t('TODO: результат уточняется у команды.')}</TodoNotice>}
          </DetailSection>
        )}
        {(features.length > 0 || project.todo) && (
          <DetailSection id="project-features" title={project.featuresTitle || 'Функции'} inDevelopment={inDevelopment}>
            {features.length > 0 ? (
              <ul>{features.map(feature => <li key={feature.id}>{t(feature.label)}</li>)}</ul>
            ) : <TodoNotice>{t('TODO: список функций уточняется у команды.')}</TodoNotice>}
          </DetailSection>
        )}
        {project.instagram && (
          <div className="ec-actions">
            <a className="ec-action" href={project.instagram}>{t('Instagram проекта')} <span aria-hidden="true">↗</span></a>
          </div>
        )}
      </div>
    </main>
  )
}
