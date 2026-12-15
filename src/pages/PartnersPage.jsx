import { Link } from 'react-router-dom'
import ClubPhoto from '../components/ClubPhoto.jsx'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { partnershipPhoto } from '../data/media.js'
import { partnershipTopics } from '../data/partners.js'
import { projects } from '../data/projects.js'
import { site } from '../data/site.js'
import './PartnersPage.css'

function PartnershipHero() {
  const { t } = useLanguage()
  return (
    <header className="ec-partners-hero">
      <div className="ec-container">
        <nav className="ec-breadcrumb" aria-label={t('Хлебные крошки')}>
          <Link to="/">{t('Главная')}</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{t('Партнёрам')}</span>
        </nav>
        <div className="ec-partners-invite">
          <h1>{t('Партнёрство с Enactus EC')}</h1>
          <p>{t('Мы, студенты Инженерного колледжа Light Academy в Бишкеке, ищем партнёров для четырёх проектов.')}</p>
          <a className="ec-action" href="#partnership-contact">
            {t('Обсудить сотрудничество')}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v17m-7-7 7 7 7-7" />
            </svg>
          </a>
        </div>
      </div>
      <figure className="ec-partners-scene">
        <ClubPhoto photo={partnershipPhoto} priority sizes="(max-width: 767px) 120vw, max(740px, 76vw)" />
        <figcaption>{t(partnershipPhoto.caption)}</figcaption>
      </figure>
    </header>
  )
}

function PartnershipTopics() {
  const { t } = useLanguage()
  return (
    <RevealSection className="ec-section ec-reveal ec-partners-topics" aria-labelledby="partnership-topics">
      <div className="ec-container">
        <h2 id="partnership-topics">{t('Что можно обсудить')}</h2>
        <ul>
          {partnershipTopics.map(topic => (
            <li key={topic.id}>
              <h3>{t(topic.title)}</h3>
              <p>{t(topic.description)}</p>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}

function PartnershipProjects() {
  const { t } = useLanguage()
  return (
    <RevealSection className="ec-section ec-reveal ec-partners-projects" aria-labelledby="partnership-projects">
      <div className="ec-container">
        <h2 id="partnership-projects">{t('С какими проектами можно познакомиться')}</h2>
        <ul>
          {projects.map(project => (
            <li key={project.id}>
              <Link
                to={`/projects/${project.id}`}
                aria-labelledby={`partners-${project.id}`}
                aria-describedby={`partners-${project.id}-description`}
              >
                <ProjectLogo src={project.logo} />
                <h3 id={`partners-${project.id}`}>{project.wordmark?.join('') || project.name}</h3>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
                <p id={`partners-${project.id}-description`}>
                  {t(project.description)}
                  {project.statusNote && <strong>{t(project.statusNote)}</strong>}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}

function PartnershipContact() {
  const { t } = useLanguage()
  return (
    <RevealSection
      id="partnership-contact"
      className="ec-section ec-reveal ec-partners-contact"
      aria-labelledby="partnership-question"
      tabIndex={-1}
    >
      <div className="ec-container">
        <h2 id="partnership-question">{t('Есть идея для сотрудничества?')}</h2>
        <p>{t('Расскажите, чем вы занимаетесь, какой проект вас заинтересовал и что вы хотели бы предложить.')}</p>
        <a className="ec-action" href={site.contacts.instagram.href}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="18" cy="6" r="1.2" stroke="none" fill="currentColor" />
          </svg>
          {t('Связаться в Instagram')}
        </a>
        <p className="ec-partners-phone">
          {t('Телефон колледжа')} <a href={site.contacts.phone.href}>{site.contacts.phone.label}</a>
        </p>
        <svg className="ec-partners-plane" viewBox="0 0 400 280" fill="none" aria-hidden="true">
          <path d="M18 124 384 12 291 259 176 187 112 241 106 152Z" />
          <path d="M106 152 384 12 144 168 112 241M144 168l32 19" />
          <path fill="currentColor" d="m112 241 32-73 32 19Z" />
        </svg>
      </div>
    </RevealSection>
  )
}

export default function PartnersPage() {
  return (
    <main className="ec-partners">
      <PartnershipHero />
      <PartnershipTopics />
      <PartnershipProjects />
      <PartnershipContact />
    </main>
  )
}
