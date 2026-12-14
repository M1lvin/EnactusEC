import { Link } from 'react-router-dom'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import bakeryBox from '../media/sakta-bakery-box.webp'
import './SaktaPage.css'

function BakeryIllustration({ price }) {
  const { t } = useLanguage()

  return (
    <div className="sakta-illustration" aria-hidden="true">
      <div className="sakta-photo">
        <img src={bakeryBox} width="1240" height="930" alt="" fetchPriority="high" />
      </div>
      <div className="sakta-phone">
        <div className="sakta-phone-screen">
          <span className="sakta-demo-label">{t('Пример заказа')}</span>
          <strong>{t('Заказ оплачен')}</strong>
          <div className="sakta-pickup-code"><i /><i /><i /></div>
          <span>{t('Код выдачи')}</span>
          <div className="sakta-phone-total"><span>{t('Итого')}</span><b>{price} {t('сом')}</b></div>
        </div>
      </div>
    </div>
  )
}

export default function SaktaPage({ project }) {
  const { t } = useLanguage()
  const { hero, priceExample, steps, partner } = project

  return (
    <main className="sakta-page">
      <header className="sakta-hero">
        <div className="ec-container sakta-mast">
          <div className="sakta-intro">
            <div className="sakta-brand"><ProjectLogo src={project.logo} loading="eager" />{project.name}</div>
            <h1>
              <span className="ec-sr-only">{project.name} — </span>
              {t(hero.title)}
            </h1>
            <p>{t(hero.summary)}</p>
            <div className="ec-actions">
              <a className="ec-action" href={project.appStore}>{t('Скачать в App Store')} <span aria-hidden="true">↗</span></a>
              <a className="sakta-outline" href={project.website}>{t('Сайт SAKTA')} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <BakeryIllustration price={priceExample.discounted} />
        </div>
      </header>

      <RevealSection className="ec-container ec-reveal sakta-flow" aria-labelledby="sakta-how">
        <h2 id="sakta-how">{t('Как купить бокс')}</h2>
        <ol className="sakta-steps" role="list">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="sakta-step-number" aria-hidden="true">0{index + 1}</span>
              <h3>{t(step.title)}</h3>
              <p>{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </RevealSection>

      <RevealSection className="ec-reveal sakta-savings" aria-labelledby="sakta-savings">
        <div className="ec-container sakta-savings-inner">
          <div>
            <h2 id="sakta-savings">{t('Сколько можно сэкономить')}</h2>
            <p>{t('По данным SAKTA, скидка на боксы начинается от 50%.')}</p>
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
