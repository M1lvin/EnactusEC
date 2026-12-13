import PageHero from '../components/PageHero.jsx'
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
    <main><PageHero title="Проект не найден" /><div className="ec-page ec-page-content"><Link className="ec-project-back" to="/projects">К списку проектов</Link></div>
    </main>
  )

  const direction = directions.find(item => item.id === project.direction)
  const { payment, team, features = [] } = project
  const inDevelopment = Boolean(project.statusNote)

  return (
    <main>
      <PageHero title={project.name} intro={project.exhibition} />
      <div className="ec-page ec-page-content">
        <Link className="ec-project-back" to="/projects">{t('Все проекты')}</Link>
        {(project.image || project.todo) && (
          <div className="ec-project-media">
            {project.image
              ? <img className="ec-project-detail-image" src={project.image} alt={project.name} />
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
            <p>{t(project.solution || project.description)}</p>
            {project.problem && <p>{t(project.problem)}</p>}
          </DetailSection>
        )}
        {(project.result || project.todo) && (
          <DetailSection id="project-result" title="Результат">
            {project.result ? <p>{t(project.result)}</p> : <TodoNotice>{t('TODO: результат уточняется у команды.')}</TodoNotice>}
          </DetailSection>
        )}
        {payment && (
          <DetailSection id="project-payment" title={payment.title} inDevelopment={inDevelopment}>
            <p>{t(payment.summary)}</p>
            <h3>{t('Для пассажира')}</h3>
            <p>{t(payment.passenger)}</p>
            <h3>{t('Для сервиса')}</h3>
            <p>{t(payment.service)}</p>
          </DetailSection>
        )}
        {(features.length > 0 || project.todo) && (
          <DetailSection id="project-features" title={project.featuresTitle || 'Функции'} inDevelopment={inDevelopment}>
            {features.length > 0 ? (
              <ul>{features.map(feature => <li key={feature.id}>{t(feature.label)}</li>)}</ul>
            ) : <TodoNotice>{t('TODO: список функций уточняется у команды.')}</TodoNotice>}
          </DetailSection>
        )}
        {team && (
          <DetailSection id="project-team" title="Команда проекта">
            <p>{t(team.history)}</p>
            <ul className="ec-project-members" lang="ru">
              {team.members.map(name => <li key={name}>{name}</li>)}
            </ul>
          </DetailSection>
        )}
      </div>
    </main>
  )
}
