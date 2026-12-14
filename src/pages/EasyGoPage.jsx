import { Link } from 'react-router-dom'
import { EasyGoPhone, EasyGoRoad, EasyGoWordmark, SafetyPhone } from '../components/EasyGoArt.jsx'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import './EasyGoPage.css'

function RideIntro({ project }) {
  const { t } = useLanguage()
  const { hero, ride } = project
  return (
    <>
      <header className="eg-hero">
        <div className="ec-container eg-mast">
          <div className="eg-intro">
            <h1>
              <ProjectLogo src={project.logo} loading="eager" />
              <EasyGoWordmark parts={project.wordmark} />
            </h1>
            <p className="eg-lead">{t(hero.lead)} <strong>{t(hero.headline)}</strong></p>
            <p className="eg-subtitle">{t(hero.subtitle)}</p>
          </div>
          <EasyGoPhone project={project} />
        </div>
        <EasyGoRoad />
      </header>
      <RevealSection className="ec-container ec-reveal eg-ride" aria-labelledby="project-description">
        <div>
          <h2 id="project-description">{t(ride.title)}</h2>
          <p>{t(project.solution)}</p>
        </div>
        <ol>
          {ride.steps.map((step, index) => (
            <li key={step}><span aria-hidden="true">0{index + 1}</span>{t(step)}</li>
          ))}
        </ol>
      </RevealSection>
    </>
  )
}

function Payment({ payment }) {
  const { t } = useLanguage()
  return (
    <RevealSection className="ec-reveal eg-payment" aria-labelledby="project-payment">
      <div className="ec-container">
        <div className="eg-payment-flow">
          <div>
            <div className="eg-status">{t(payment.status)}</div>
            <h2 id="project-payment">{t(payment.title[0])} <span>{t(payment.title[1])}</span></h2>
            <p>{t(payment.summary)}</p>
          </div>
          <ol className="eg-payment-steps">
            {payment.steps.map(step => (
              <li key={step}><span className="eg-icon" aria-hidden="true" />{t(step)}</li>
            ))}
          </ol>
        </div>
        <div className="eg-benefits">
          <div><h3>{t('Для пассажира')}</h3><p>{t(payment.passenger)}</p></div>
          <div><h3>{t('Для сервиса')}</h3><p>{t(payment.service)}</p></div>
        </div>
      </div>
    </RevealSection>
  )
}

function Safety({ project }) {
  const { t } = useLanguage()
  return (
    <RevealSection className="ec-container ec-reveal eg-safety" aria-labelledby="project-features">
      <SafetyPhone />
      <div>
        <div className="eg-status">{t(project.featuresStatus)}</div>
        <h2 id="project-features">{t(project.featuresTitle)}</h2>
        <ul className="eg-features">
          {project.features.map(feature => (
            <li key={feature.id}>
              <h3>{t(feature.label)}</h3>
              <p>{t(feature.text)}</p>
            </li>
          ))}
        </ul>
        <p className="eg-note">{t(project.verificationPlan)}</p>
      </div>
    </RevealSection>
  )
}

function ProjectTeam({ project }) {
  const { t } = useLanguage()
  return (
    <RevealSection className="ec-container ec-reveal eg-team" aria-labelledby="project-team">
      <div>
        <h2 id="project-team">{t('Команда проекта')}</h2>
        <p>{t(project.team.history)} {t(project.problem)}</p>
        <ul className="ec-project-members" lang="ru">
          {project.team.members.map(name => <li key={name}>{name}</li>)}
        </ul>
        <h3 className="eg-exhibition">{t('Что уже сделали')}</h3>
        <p>{t(project.result)}</p>
        <div className="ec-actions">
          <a className="ec-action" href={project.instagram}>{t('Instagram проекта')} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <img src={project.image} alt={t(project.imageAlt)} width="2560" height="1708" loading="lazy" />
    </RevealSection>
  )
}

export default function EasyGoPage({ project }) {
  const { t } = useLanguage()
  return (
    <main className="eg-page">
      <RideIntro project={project} />
      <Payment payment={project.payment} />
      <Safety project={project} />
      <ProjectTeam project={project} />
      <nav className="ec-container eg-back" aria-label={t('Хлебные крошки')}>
        <Link to="/">{t('Главная')}</Link> / <Link to="/projects">{t('Все проекты')}</Link> / <span aria-current="page">{project.name}</span>
      </nav>
    </main>
  )
}
