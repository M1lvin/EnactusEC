import ActionLink from './ActionLink.jsx'
import ClubPhoto from './ClubPhoto.jsx'
import { media } from '../data/media.js'
import './Hero.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Hero({ slogan, affiliation }) {
  const { t } = useLanguage()
  return <section className="ec-home-hero" aria-labelledby="hero-title">
    <div className="ec-hero-photo"><ClubPhoto photo={media.team} priority />
      <div className="ec-hero-caption"><div className="ec-container"><p className="ec-kicker">{t(affiliation)}</p><h1 id="hero-title">{t('Мы —')} <span>Enactus EC</span></h1></div></div>
    </div>
    <div className="ec-hero-message"><div className="ec-container"><p>{t(slogan)}</p><ActionLink to="/join">{t('Присоединиться')}</ActionLink></div></div>
  </section>
}
