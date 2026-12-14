import { Link } from 'react-router-dom'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import './EcoBrewPage.css'

function ProductIntro({ project }) {
  const { t } = useLanguage()
  const { hero, steps } = project

  return (
    <>
      <header className="eb-hero">
        <img src={hero.image} alt={t(hero.alt)} width="1923" height="818" fetchPriority="high" />
        <div className="ec-container eb-intro">
          <h1>{project.name}</h1>
          <p>{t(hero.title)}</p>
          <div className="eb-links">
            <a className="eb-button" href="#ecobrew-process">{t('Как делают EcoBrew')} <span aria-hidden="true">↓</span></a>
            <a href={project.instagram}>Instagram <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </header>
      <RevealSection className="ec-container ec-reveal eb-process" id="ecobrew-process" aria-labelledby="eb-steps">
        <h2 id="eb-steps">{t('От кофейни до цветочного горшка')}</h2>
        <ol>
          {steps.map(step => (
            <li key={step.title}>
              <img src={step.image} width="440" height="455" alt="" />
              <h3>{t(step.title)}</h3>
              <p>{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </RevealSection>
    </>
  )
}

function FirstBatch({ project }) {
  const { t } = useLanguage()
  const { trial, result, videos } = project

  return (
    <RevealSection className="ec-reveal eb-trial" aria-labelledby="eb-result">
      <div className="ec-container eb-split">
        <div className="eb-photos">
          {trial.photos.map(photo => (
            <img key={photo.src} src={photo.src} alt={t(photo.alt)} loading="lazy" />
          ))}
        </div>
        <div>
          <h2 id="eb-result">{t('От первого опыта до продаж')}</h2>
          <p>{t(trial.text)} {t(result)}</p>
          <h3>{t('Видео команды в Instagram')}</h3>
          <ul>
            {videos.map(video => (
              <li key={video.url}>
                <a href={video.url}>{t(video.title)} <span aria-hidden="true">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </RevealSection>
  )
}

export default function EcoBrewPage({ project }) {
  const { t } = useLanguage()
  return (
    <main className="eb-page">
      <ProductIntro project={project} />
      <FirstBatch project={project} />
      <RevealSection className="ec-container ec-reveal eb-split eb-team" aria-labelledby="eb-team">
        <div>
          <h2 id="eb-team"><ProjectLogo src={project.logo} />{t('Команда проекта')}</h2>
          <p>{t(project.team.intro)}</p>
          <p>{t(project.team.plans)}</p>
          <a className="eb-button" href={project.instagram}>{t('Написать команде')} <span aria-hidden="true">↗</span></a>
        </div>
        <img src={project.image} alt={t(project.imageAlt)} width="1440" height="961" loading="lazy" />
      </RevealSection>
      <nav className="ec-container eb-back" aria-label={t('Хлебные крошки')}>
        <Link to="/">{t('Главная')}</Link> / <Link to="/projects">{t('Все проекты')}</Link> / <span aria-current="page">{project.name}</span>
      </nav>
    </main>
  )
}
