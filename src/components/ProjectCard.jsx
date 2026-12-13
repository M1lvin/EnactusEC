import { Link } from 'react-router-dom'
import { EasyGoRoad, EasyGoWordmark } from './EasyGoArt.jsx'
import TodoNotice from './TodoNotice.jsx'
import './ProjectCard.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function ProjectCard({ project }) {
  const { t } = useLanguage()
  return <article className="ec-project-card">
    {project.id === 'easygo' ? (
      <div className="eg-cover" aria-hidden="true">
        <EasyGoWordmark parts={project.wordmark} />
        <EasyGoRoad />
      </div>
    ) : (
      <div className="ec-project-cover">
        {project.image ? <img src={project.image} alt={t(project.imageAlt || project.name)} loading="lazy" /> : (
          <>
            <b aria-hidden="true">{project.name}</b>
            {project.todo && <span>{t('TODO: фото проекта')}</span>}
          </>
        )}
      </div>
    )}
    <div className="ec-card-copy">{project.exhibition && <p className="ec-meta">{t(project.exhibition)}</p>}<h3><Link to={`/projects/${project.id}`}>{project.name}<span aria-hidden="true">↗</span></Link></h3>
      {project.description ? <p>{t(project.description)}</p> : <TodoNotice>{t('TODO: описание проекта от команды.')}</TodoNotice>}
      {project.statusNote && <p className="ec-project-status"><span className="ec-badge">{t(project.statusLabel)}</span>{t(project.statusNote)}</p>}
      <p className="ec-card-more" aria-hidden="true">{t('Подробнее о проекте →')}</p>
    </div>
  </article>
}
