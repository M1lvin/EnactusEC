import { Link } from 'react-router-dom'
import { ProjectCover } from './ProjectBrand.jsx'
import TodoNotice from './TodoNotice.jsx'
import './ProjectCard.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function ProjectCard({ project }) {
  const { t } = useLanguage()
  return <article className="ec-project-card">
    <ProjectCover project={project} />
    <div className="ec-card-copy">{project.exhibition && <p className="ec-meta">{t(project.exhibition)}</p>}<h3><Link to={`/projects/${project.id}`}>{project.name}<span aria-hidden="true">↗</span></Link></h3>
      {project.description ? <p>{t(project.description)}</p> : <TodoNotice>{t('TODO: описание проекта от команды.')}</TodoNotice>}
      {project.statusNote && <p className="ec-project-status"><span className="ec-badge">{t(project.statusLabel)}</span>{t(project.statusNote)}</p>}
      <p className="ec-card-more" aria-hidden="true">{t('Подробнее о проекте →')}</p>
    </div>
  </article>
}
