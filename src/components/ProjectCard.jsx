import { Link } from 'react-router-dom'
import { ProjectLogo } from './ProjectBrand.jsx'
import RevealSection from './RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { projectStories } from '../data/projectStories.js'
import tracker from '../media/keepo-concept.svg'
import bakery from '../media/sakta-bakery-box.webp'
import './ProjectCard.css'

function StoryVisual({ project }) {
  const { t } = useLanguage()
  switch (project.id) {
    case 'ecobrew':
      return <img src={project.hero.image} alt={t(project.hero.alt)} fetchPriority="high" />
    case 'easygo':
      return <>
        <img src={project.image} loading="lazy" alt={t(project.imageAlt)} />
        <svg className="shared-ride" viewBox="0 0 500 104" fill="none" strokeWidth="5" aria-hidden="true">
          <path pathLength="1" stroke="#cc95ff" d="M20 18H98C158 18 158 52 220 52" />
          <path pathLength="1" stroke="#fff" d="M20 86H98C158 86 158 52 220 52" />
          <path pathLength="1" stroke="#cc95ff" d="M220 52H310Q330 52 348 34T386 16H480" />
          <circle cx="20" cy="18" r="9" fill="#cc95ff" />
          <circle cx="20" cy="86" r="9" fill="white" />
          <circle cx="220" cy="52" r="10" fill="#261838" stroke="white" />
          <circle cx="480" cy="16" r="9" fill="#cc95ff" />
        </svg>
      </>
    case 'keepo':
      return <>
        <img src={tracker} loading="lazy" alt="" />
        <figcaption>{t('Эскиз устройства')}</figcaption>
      </>
    case 'sakta': {
      const { product, regular, discounted } = project.priceExample
      return <>
        <img src={bakery} loading="lazy" alt={t(product)} />
        <figcaption>
          {t('Пример с сайта SAKTA')}
          <strong><s>{regular}</s> {discounted} {t('сом')}</strong>
        </figcaption>
      </>
    }
  }
}

export default function ProjectCard({ project }) {
  const { language } = useLanguage()
  const story = projectStories[project.id][language]
  const name = project.wordmark?.join('') || project.name
  return (
    <RevealSection className={`story story-${project.id} ec-reveal`} id={project.id} aria-labelledby={`${project.id}-title`} tabIndex={-1}>
      <figure className="story-art"><StoryVisual project={project} /></figure>
      <div className="story-copy">
        <div className="story-scene">
          <ProjectLogo src={project.logo} loading="eager" />
          {story.scene}
        </div>
        <h2 id={`${project.id}-title`}>{name}</h2>
        <h3>{story.title}</h3>
        <p>{story.text}</p>
        <p className="story-status">{story.status}</p>
        <Link className="ec-action" to={`/projects/${project.id}`}>
          {language === 'en' ? 'Explore' : 'Открыть'} {name} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </RevealSection>
  )
}
