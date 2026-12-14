import { Link } from 'react-router-dom'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import './SaktaPage.css'

export default function SaktaPage({ project }) {
  const { t } = useLanguage()
  const { hero, priceExample, steps, partner } = project

  return (
    <main className="sakta-page">
      <header className="sakta-hero">
        <div className="ec-container sakta-mast">
          <div className="sakta-intro">
            <h1>
              <span className="sakta-brand"><ProjectLogo src={project.logo} loading="eager" />{project.name}</span>
              {t(hero.title)}
            </h1>
            <p>{t(hero.summary)}</p>
            <div className="ec-actions">
              <a className="ec-action" href={project.appStore}>App Store <span aria-hidden="true">↗</span></a>
              <a className="sakta-outline" href={project.website}>{t('Сайт SAKTA')} <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <figure className="sakta-price">
            <figcaption>{t('Пример с сайта SAKTA')}</figcaption>
            <p className="sakta-product">{t(priceExample.product)}</p>
            <dl>
              <div><dt>{t('Обычная цена')}</dt><dd>{priceExample.regular} {t('сом')}</dd></div>
              <div><dt>{t('Цена в SAKTA')}</dt><dd><strong>{priceExample.discounted}</strong> {t('сом')}</dd></div>
            </dl>
          </figure>
        </div>
      </header>

      <RevealSection className="ec-container ec-reveal sakta-flow" aria-labelledby="sakta-how">
        <div>
          <h2 id="sakta-how">{t('Как купить бокс')}</h2>
          <p>{t('По данным SAKTA, скидка на боксы начинается от 50%.')}</p>
        </div>
        <ol className="sakta-steps">
          {steps.map(step => (
            <li key={step.title}>
              <h3>{t(step.title)}</h3>
              <p>{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </RevealSection>

      <RevealSection className="ec-reveal sakta-partner" aria-labelledby="sakta-partner">
        <div className="ec-container sakta-partner-inner">
          <div>
            <h2 id="sakta-partner">{t(partner.title)}</h2>
            <p>{t(partner.text)}</p>
          </div>
          <a className="ec-action" href={project.partnerUrl}>{t('Стать партнёром')} <span aria-hidden="true">↗</span></a>
        </div>
      </RevealSection>

      <div className="ec-container sakta-footer">
        <nav aria-label={t('Хлебные крошки')}>
          <Link to="/">{t('Главная')}</Link> / <Link to="/projects">{t('Все проекты')}</Link> / <span aria-current="page">{project.name}</span>
        </nav>
        <a href={project.instagram}>{t('Instagram проекта')} <span aria-hidden="true">↗</span></a>
      </div>
    </main>
  )
}
