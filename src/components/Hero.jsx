import ActionLink from './ActionLink.jsx'
import ClubPhoto from './ClubPhoto.jsx'
import { media } from '../data/media.js'
import './Hero.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Hero({ slogan, affiliation }) {
  const { t } = useLanguage()
  return (
    <section className="ec-home-hero" aria-labelledby="hero-title">
      <div className="ec-container ec-hero-layout">
        <div className="ec-hero-copy">
          <h1 id="hero-title"><span>{t('Мы —')}</span>{' '}Enactus EC</h1>
          <p className="ec-hero-affiliation">{t(affiliation)}</p>
          <p className="ec-hero-description">{t(slogan)}</p>
          <div className="ec-hero-action">
            <ActionLink to="/join">{t('Присоединиться')}</ActionLink>
          </div>
        </div>
        <div className="ec-hero-photo">
          <ClubPhoto photo={media.team} priority />
        </div>
      </div>
    </section>
  )
}
