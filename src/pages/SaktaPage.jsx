import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import bakeryBox from '../media/sakta-bakery-box.webp'
import croissant from '../media/sakta-croissant.webp'
import './SaktaPage.css'

function HeroArt({ example }) {
  const { t } = useLanguage()
  const discount = Math.round((1 - example.discounted / example.regular) * 100)

  return (
    <div className="sakta-art" aria-hidden="true">
      <div className="sakta-art-disc" />
      <div className="sakta-phone">
        <div className="sakta-phone-screen">
          <div className="sakta-phone-title">{t('Боксы рядом')}</div>
          <div className="sakta-offer">
            <img src={bakeryBox} width="1240" height="930" alt="" fetchPriority="high" />
            <div>
              <b>{t(example.product)}</b>
              <span><s>{example.regular}</s> <strong>{example.discounted} {t('сом')}</strong></span>
            </div>
          </div>
          <div className="sakta-phone-location"><i />{t('Самовывоз из пекарни')}</div>
        </div>
      </div>
      <span className="sakta-discount-tag">−{discount}%</span>
      <img className="sakta-croissant" src={croissant} width="610" height="407" alt="" />
    </div>
  )
}

function OrderPreview({ step, example }) {
  const { t } = useLanguage()

  return (
    <div className="sakta-preview" aria-hidden="true">
      <div className="sakta-demo-screen" key={step}>
        <small>{t('Пример заказа')}</small>
        {step === 'find' && (
          <>
            <strong>{t('Боксы рядом')}</strong>
            <div className="sakta-demo-map"><i /><i /><i /></div>
            <div className="sakta-demo-total"><span>{t(example.product)}</span><b>{example.discounted} {t('сом')}</b></div>
          </>
        )}
        {step === 'pay' && (
          <>
            <strong>{t('Бокс забронирован')}</strong>
            <img className="sakta-demo-photo" src={bakeryBox} width="1240" height="930" alt="" loading="lazy" />
            <div className="sakta-demo-total"><span>{t('Итого')}</span><b>{example.discounted} {t('сом')}</b></div>
          </>
        )}
        {step === 'pickup' && (
          <>
            <strong>{t('Заказ оплачен')}</strong>
            <div className="sakta-pickup-code"><i /><i /><i /></div>
            <div className="sakta-demo-total"><span>{t('Код выдачи')}</span><b>{t('Покажите на кассе')}</b></div>
          </>
        )}
      </div>
    </div>
  )
}

function OrderFlow({ steps, example }) {
  const { t } = useLanguage()
  const [stepId, setStepId] = useState(steps[0].id)

  return (
    <RevealSection className="ec-container ec-reveal sakta-flow" id="sakta-how" aria-labelledby="sakta-how-title">
      <h2 id="sakta-how-title">{t('Как купить бокс')}</h2>
      <div className="sakta-flow-layout">
        <OrderPreview step={stepId} example={example} />
        <ol className="sakta-steps" role="list">
          {steps.map((step, index) => (
            <li key={step.id} data-active={step.id === stepId}>
              <button
                className="sakta-step"
                type="button"
                aria-pressed={step.id === stepId}
                aria-describedby={`sakta-step-${step.id}`}
                onClick={() => setStepId(step.id)}
              >
                <span aria-hidden="true">0{index + 1}</span>{t(step.title)}
              </button>
              <p id={`sakta-step-${step.id}`}>{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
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
            <p className="sakta-location">{t(hero.location)} <span>{t(hero.discount)}</span></p>
            <h1><span className="ec-sr-only">{project.name} — </span>{t(hero.title)}</h1>
            <p className="sakta-summary">{t(hero.summary)}</p>
            <div className="ec-actions">
              <a className="ec-action" href={project.appStore}>{t('Скачать в App Store')} <span aria-hidden="true">↗</span></a>
              <a className="sakta-outline" href={project.website}>{t('Сайт SAKTA')} <span aria-hidden="true">↗</span></a>
            </div>
            <a className="sakta-jump" href="#sakta-how">{t('Как купить бокс')} <span aria-hidden="true">↓</span></a>
          </div>
          <HeroArt example={priceExample} />
        </div>
        <div className="sakta-categories">
          <ul className="ec-container" role="list">
            {project.categories.map(category => <li key={category}>{t(category)}</li>)}
          </ul>
        </div>
      </header>

      <OrderFlow steps={steps} example={priceExample} />

      <RevealSection className="ec-container ec-reveal sakta-savings" aria-labelledby="sakta-savings">
        <div className="sakta-savings-inner">
          <div>
            <h2 id="sakta-savings">{t('Сколько можно сэкономить')}</h2>
            <p>{t('Пример с сайта SAKTA')}</p>
            <div className="sakta-savings-total">
              <strong>{priceExample.regular - priceExample.discounted}</strong> {t('сом экономии')}
            </div>
          </div>
          <figure className="sakta-price">
            <figcaption>{t(priceExample.product)}</figcaption>
            <dl>
              <div><dt>{t('Обычная цена')}</dt><dd><s>{priceExample.regular} {t('сом')}</s></dd></div>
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
            <a className="ec-action" href={project.partnerUrl}>{t('Стать партнёром')} <span aria-hidden="true">↗</span></a>
          </div>
          <img src={bakeryBox} width="1240" height="930" alt="" loading="lazy" />
        </div>
      </RevealSection>

      <RevealSection className="ec-container ec-reveal sakta-faq" aria-labelledby="sakta-faq">
        <h2 id="sakta-faq">{t('Частые вопросы')}</h2>
        <div>
          {project.faq.map(({ question, answer }) => (
            <details key={question}>
              <summary>{t(question)}<span aria-hidden="true" /></summary>
              <p>{t(answer)}</p>
            </details>
          ))}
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
