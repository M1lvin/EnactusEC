import { Link } from 'react-router-dom'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import './KeepoPage.css'

function KeepoMap() {
  return (
    <svg className="keepo-map" viewBox="0 0 520 400" fill="none" aria-hidden="true">
      <defs>
        <pattern id="keepo-streets" width="138" height="104" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <path d="M0 0H138V104H0Z M64 0V104 M64 46H138" stroke="currentColor" strokeWidth="4" />
        </pattern>
        <clipPath id="keepo-city"><circle cx="260" cy="200" r="196" /></clipPath>
      </defs>
      <g clipPath="url(#keepo-city)">
        <path fill="var(--city)" d="M0 0H520V400H0Z" />
        <path fill="url(#keepo-streets)" d="M0 0H520V400H0Z" />
        <path d="M32 36C240 90 98 245 244 332S410 320 505 383" stroke="currentColor" strokeWidth="23" />
        <path d="M86 351L180 309Q194 303 187 288L157 219Q151 205 166 198L260 156" stroke="#3578ab" strokeWidth="6" strokeDasharray="4 13" strokeLinecap="round" />
      </g>
      <ellipse cx="260" cy="279" rx="65" ry="15" fill="#13365a" opacity=".18" />
      <path d="M260 282C242 264 173 191 173 142a87 87 0 1 1 174 0c0 49-69 122-87 140Z" fill="#13365a" stroke="#fff" strokeWidth="7" />
      <path d="M260 184C246 172 215 151 215 130C215 105 245 98 260 118C275 98 305 105 305 130C305 151 274 172 260 184Z" fill="var(--accent)" />
    </svg>
  )
}

export default function KeepoPage({ project }) {
  const { t } = useLanguage()
  return (
    <main className="keepo-page">
      <header className="keepo-hero">
        <div className="ec-container keepo-intro">
          <div>
            <Link to="/projects"><span aria-hidden="true">← </span>{t('Все проекты')}</Link>
            <h1>{project.name}</h1>
            <p>{t(project.intro)}</p>
            <small>{t(project.notice)}</small>
            <a className="ec-action" href={project.instagram}>{t('Instagram проекта')} <span aria-hidden="true">↗</span></a>
          </div>
          <KeepoMap />
        </div>
      </header>
      <RevealSection className="ec-container ec-reveal keepo-products" aria-label={t('Направления проекта')}>
        {project.products.map(product => (
          <article key={product.name}>
            <h2>{product.name}</h2>
            <p><strong>{t(product.description)}</strong></p>
            <p>{t(product.concept)}</p>
            {product.post && <a href={product.post}>{t('Публикация о трекере')} <span aria-hidden="true">↗</span></a>}
          </article>
        ))}
      </RevealSection>
      <RevealSection className="ec-container ec-reveal keepo-tests">
        <h2>{t('Что команда планирует проверить')}</h2>
        <ul>{project.tests.map(test => <li key={test}>{t(test)}</li>)}</ul>
      </RevealSection>
    </main>
  )
}
