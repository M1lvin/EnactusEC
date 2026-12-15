import { useLanguage } from '../context/LanguageContext.jsx'
import './ProjectBrand.css'

// Название проекта всегда есть рядом со знаком.
export function ProjectLogo({ src, loading = 'lazy' }) {
  if (!src) return null
  return <img className="ec-project-logo" src={src} width="512" height="512" alt="" loading={loading} decoding="async" />
}

export function ProjectCover({ project }) {
  const { t } = useLanguage()
  return (
    <div className="ec-project-cover" data-project={project.id}>
      {project.logo ? (
        <ProjectLogo src={project.logo} />
      ) : project.image ? (
        <img src={project.image} alt={t(project.imageAlt || project.name)} loading="lazy" />
      ) : (
        <b aria-hidden="true">{project.name}</b>
      )}
    </div>
  )
}
