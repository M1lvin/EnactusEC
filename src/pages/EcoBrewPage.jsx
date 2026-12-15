import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import './EcoBrewPage.css'
import './EcoBrewArt.css'

function followLight(event) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const hero = event.currentTarget
  const bounds = hero.getBoundingClientRect()
  hero.style.setProperty('--light-x', `${event.clientX - bounds.left}px`)
  hero.style.setProperty('--light-y', `${event.clientY - bounds.top}px`)
}

function CoffeeTrail() {
  return (
    <span className="eb-trail" aria-hidden="true">
      <svg viewBox="0 0 160 60" preserveAspectRatio="none">
        <path d="M3 44 Q75 -22 157 38" pathLength="1" />
      </svg>
    </span>
  )
}

function ProductIntro({ project }) {
  const { t } = useLanguage()
  const { hero, steps } = project

  return (
    <>
      <header className="eb-hero" onPointerMove={followLight}>
        <img src={hero.image} alt={t(hero.alt)} width="1923" height="818" fetchPriority="high" />
        <div className="eb-sunlight" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="ec-container eb-intro">
          <h1>
            {project.name}
            <span className="eb-seed" aria-hidden="true" />
            <span className="eb-sprout" aria-hidden="true" />
          </h1>
          <p>{t(hero.title)}</p>
          <div className="eb-links">
            <a className="eb-button" href="#ecobrew-process">{t('Как делают EcoBrew')} <span aria-hidden="true">↓</span></a>
            <a href={project.instagram}>Instagram <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </header>
      <section className="ec-container eb-process" id="ecobrew-process" aria-labelledby="eb-steps">
        <h2 id="eb-steps">{t('От кофейни до цветочного горшка')}</h2>
        <ol>
          {steps.map((step, index) => (
            <li key={step.title}>
              <RevealSection className="ec-reveal eb-step">
                {index > 0 && <CoffeeTrail />}
                <img src={step.image} width="440" height="455" alt="" />
                <h3>{t(step.title)}</h3>
                <p>{t(step.text)}</p>
              </RevealSection>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

function ProjectPhoto({ src, alt }) {
  const dialog = useRef(null)
  const { language, t } = useLanguage()
  const caption = t(alt)

  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) {
    return (
      <a className="eb-print" href={src}>
        <img src={src} alt={caption} loading="lazy" />
        <span aria-hidden="true">+</span>
      </a>
    )
  }

  return (
    <>
      <button className="eb-print" type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <img src={src} alt={caption} loading="lazy" />
        <span aria-hidden="true">+</span>
      </button>
      <dialog className="eb-viewer" ref={dialog} aria-label={caption}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <figure>
          <img src={src} alt="" loading="lazy" />
          <figcaption>{caption}</figcaption>
        </figure>
        <button type="button" onClick={() => dialog.current.close()} aria-label={language === 'ru' ? 'Закрыть' : 'Close'}>×</button>
      </dialog>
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
            <ProjectPhoto key={photo.src} {...photo} />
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
        <ProjectPhoto src={project.image} alt={project.imageAlt} />
      </RevealSection>
      <nav className="ec-container eb-back" aria-label={t('Хлебные крошки')}>
        <Link to="/">{t('Главная')}</Link> / <Link to="/projects">{t('Все проекты')}</Link> / <span aria-current="page">{project.name}</span>
      </nav>
    </main>
  )
}
