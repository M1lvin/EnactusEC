import { Link } from 'react-router-dom'
import ClubPhoto from '../components/ClubPhoto.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { teamLifeAlternates } from '../data/media.js'
import { projects } from '../data/projects.js'
import { site } from '../data/site.js'
import './AboutPage.css'

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <main className="ec-about">
      <header className="ec-about-hero">
        <ClubPhoto photo={teamLifeAlternates[0]} className="ec-about-hero-photo" priority />
        <nav className="ec-breadcrumb ec-container" aria-label={t('Хлебные крошки')}>
          <Link to="/">{t('Главная')}</Link><span aria-hidden="true"> / </span><span aria-current="page">{t('О нас')}</span>
        </nav>
        <div className="ec-about-hero-inner ec-container">
          <div className="ec-about-hero-copy">
            <p className="ec-about-affiliation">{t(site.affiliation)}</p>
            <h1><span>{t('О нас')}</span></h1>
            <p className="ec-intro">{t(site.aboutText)}</p>
            <div className="ec-about-page-links">
              <a href="#about-enactus">{t('Что такое Enactus')} <span aria-hidden="true">↓</span></a>
              <Link to="/team">{t('Наша команда')}</Link>
            </div>
          </div>
        </div>
      </header>

      <div className="ec-about-sections">
        <RevealSection aria-labelledby="about-enactus">
          <div className="ec-about-context ec-container">
            <div>
              <h2 id="about-enactus">{t('Что такое Enactus')}</h2>
              <p>{t(site.enactusExplanation)}</p>
              <p>{t(site.enactusInPractice)}</p>
              <a className="ec-about-text-link" href={site.enactusSource}>{t('О движении Enactus')}</a>
            </div>
            <div>
              <h3>{t('Зачем мы вместе')}</h3>
              <p>{site.mission ? t(site.mission) : `${t(site.slogan)}.`}</p>
              <p>{t(site.aboutClubLife)}</p>
              <Link className="ec-about-text-link" to="/team">{t('Наша команда')}</Link>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="ec-section ec-reveal ec-about-work-band" aria-labelledby="about-work">
          <div className="ec-about-work ec-container">
            <h2 id="about-work">{t('Как мы работаем')}</h2>
            <ul>
              {site.aboutActivities.map(({ title, description }) => (
                <li key={title}>
                  <h3>{t(title)}</h3>
                  <p>{t(description)}</p>
                </li>
              ))}
            </ul>
          </div>
        </RevealSection>

        <RevealSection className="ec-section ec-reveal ec-about-project-band" aria-labelledby="about-project">
          <div className="ec-about-projects ec-container">
            <div className="ec-about-projects-heading">
              <h2 id="about-project">{t('Наши проекты')}</h2>
              <Link className="ec-about-text-link" to="/projects">{t('Все проекты')}</Link>
            </div>
            <ul>
              {projects.map(project => (
                <li key={project.id} data-project={project.id}>
                  <Link className="ec-about-project-card" to={`/projects/${project.id}`} aria-labelledby={`about-project-${project.id}`}>
                    {(project.logo || project.image) && <div className="ec-about-project-visual">
                      {project.logo ? (
                        <img className="ec-about-project-logo" src={project.logo} alt="" loading="lazy" decoding="async" />
                      ) : (
                        <img src={project.image} alt={t(project.imageAlt || project.name)} loading="lazy" decoding="async" />
                      )}
                    </div>}
                    <div className="ec-about-project-copy">
                      <h3 id={`about-project-${project.id}`}>
                        {project.wordmark?.join('') || project.name}<span aria-hidden="true">↗</span>
                      </h3>
                      {project.description && <p>{t(project.description)}</p>}
                      {(project.result || project.problem) && <p>{t(project.result || project.problem)}</p>}
                      {!project.result && !project.problem && project.features?.slice(0, 2).map(feature => (
                        <p key={feature.id}>{t(feature.label)}</p>
                      ))}
                      {project.statusNote && <p className="ec-about-project-status">{t(project.statusNote)}</p>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </RevealSection>

        <RevealSection aria-labelledby="about-join">
          <div className="ec-about-join ec-container">
            <div className="ec-about-join-copy">
              <h2 id="about-join">{t('Стать частью')} <strong>Enactus EC</strong></h2>
              <p>{t('Расскажите, почему хотите вступить.')}</p>
            </div>
            <Link className="ec-about-join-stub" to="/join">
              <span>{t('Присоединиться')}</span>
              <span className="ec-about-join-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </RevealSection>
      </div>
    </main>
  )
}
