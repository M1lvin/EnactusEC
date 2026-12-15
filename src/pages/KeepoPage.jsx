import { useState } from 'react'
import { Link } from 'react-router-dom'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import tracker from '../media/keepo-concept.svg'
import './KeepoPage.css'

function ScenarioMap({ product }) {
  const { t } = useLanguage()
  const kids = product.id === 'kids'
  return (
    <div className="keepo-map" data-mode={product.id}>
      <svg viewBox="0 0 540 420" fill="none" aria-hidden="true">
        <defs>
          <pattern id="keepo-streets" width="134" height="102" patternUnits="userSpaceOnUse" patternTransform="rotate(-23)">
            <rect width="134" height="102" stroke="white" strokeWidth="9" />
            <path d="M68 0V102 M68 48H134" stroke="white" strokeWidth="5" />
            <rect x="9" y="10" width="52" height="82" rx="6" fill="#cbdcea" />
          </pattern>
        </defs>
        <rect width="540" height="420" fill="url(#keepo-streets)" />
        <path d="M20 180L135 131L169 211L54 260ZM355 320L490 263L534 366L399 423Z" fill="#acdcbc" />
        <path d="M435 -10C365 152 598 224 405 430" stroke="#92cef6" strokeWidth="36" />
        <path d="M-10 344L550 106M196 -10L385 435" stroke="white" strokeWidth="16" />
        {kids && <>
          <circle cx="132" cy="250" r="106" fill="#2871ed" fillOpacity=".12" stroke="#2871ed" strokeDasharray="6 5" strokeWidth="3" />
          <path className="keepo-route" pathLength="1" d="M100 245L119 289Q122 296 130 293L273 233Q280 230 277 223L256 172Q253 165 260 162L344 126" stroke="#185dd6" strokeWidth="8" strokeLinecap="round" />
          <circle cx="100" cy="245" r="10" fill="#185dd6" stroke="white" strokeWidth="5" />
        </>}
        <g transform={kids ? 'translate(344 126)' : 'translate(270 195)'}>
          <circle className="keepo-wave" r="80" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="2" />
          <g className="keepo-marker">
            <path d="M0 0Q-39 -34 -39 -60a39 39 0 0 1 78 0Q39 -34 0 0Z" fill="currentColor" stroke="white" strokeWidth="5" />
            <path d="M0 -40C-38 -66 -10 -86 0 -70C10 -86 38 -66 0 -40Z" fill="white" />
          </g>
        </g>
      </svg>
      <div className="keepo-alert">
        <span aria-hidden="true">♥</span>
        <div><small>{t('Пример уведомления')}</small><strong>{t(product.example)}</strong></div>
      </div>
    </div>
  )
}

function Scenarios({ project }) {
  const { t } = useLanguage()
  const [product, setProduct] = useState(project.products[0])
  const [run, setRun] = useState(0)
  return (
    <RevealSection className="ec-container ec-reveal keepo-scenarios" id="keepo-demo" aria-labelledby="keepo-heading">
      <div>
        <h2 id="keepo-heading">{t('Как это задумано')}</h2>
        <div className="keepo-controls" role="group" aria-label={t('Направления проекта')}>
          {project.products.map(item => (
            <button key={item.id} type="button" aria-pressed={product === item} onClick={() => setProduct(item)}>{item.name}</button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3>{t(product.description)}</h3>
          <p>{t(product.concept)}</p>
          {product.post && <a href={product.post}>{t('Публикация о трекере')} ↗</a>}
        </div>
      </div>
      <div>
        <ScenarioMap key={product.id + run} product={product} />
        <button type="button" className="keepo-replay" onClick={() => setRun(run + 1)}>
          <span aria-hidden="true">↻</span> {t('Повторить анимацию')}
        </button>
      </div>
    </RevealSection>
  )
}

const testIcons = [
  'M24 44Q8 28 8 19a16 16 0 1 1 32 0Q40 28 24 44ZM30 19a6 6 0 1 1-12 0a6 6 0 1 1 12 0',
  'M12 20V15a12 12 0 1 1 24 0v5M8 20h32v23H8ZM24 29v5',
  'M4 16Q24 0 44 16M10 24Q24 12 38 24M17 32Q24 26 31 32M24 40h.1',
]

export default function KeepoPage({ project }) {
  const { t } = useLanguage()
  return (
    <main className="keepo-page">
      <header className="keepo-hero">
        <div className="ec-container keepo-intro">
          <div>
            <h1><img src={project.logo} alt="" />{project.name}</h1>
            <p className="keepo-headline">{t(project.headline)}</p>
            <p>{t(project.intro)}</p>
            <div className="keepo-links">
              <a className="ec-action" href="#keepo-demo">{t('Посмотреть сценарии')} ↓</a>
              <a href={project.instagram}>Instagram ↗</a>
            </div>
            <small>{t(project.notice)}</small>
          </div>
          <figure className="keepo-device">
            <img src={tracker} alt="" width="550" height="540" fetchPriority="high" />
            <figcaption>{t('Эскиз устройства')}</figcaption>
          </figure>
        </div>
      </header>
      <Scenarios project={project} />
      <RevealSection className="ec-reveal keepo-tests">
        <div className="ec-container">
          <h2>{t('Что команда планирует проверить')}</h2>
          <ul>{project.tests.map((test, index) => (
            <li key={test}>
              <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d={testIcons[index]} /></svg>
              {t(test)}
            </li>
          ))}</ul>
        </div>
      </RevealSection>
      <nav className="ec-container keepo-back" aria-label={t('Хлебные крошки')}>
        <Link to="/">{t('Главная')}</Link> / <Link to="/projects">{t('Все проекты')}</Link> / {project.name}
      </nav>
    </main>
  )
}
