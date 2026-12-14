import ClubPhoto from './ClubPhoto.jsx'
import { homeHeroPhoto } from '../data/media.js'
import { site } from '../data/site.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import './Hero.css'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="ec-home-hero" aria-labelledby="hero-title">
      <ClubPhoto photo={homeHeroPhoto} className="ec-hero-photo" priority />
      <div className="ec-hero-bands" aria-hidden="true">
        <span className="band-yellow" />
        <span className="band-base" />
        <span className="band-shadow" />
        <span className="band-gold" />
      </div>
      <div className="ec-container ec-hero-panel">
        <h1 id="hero-title">{site.name}</h1>
        <p>{t(site.affiliation)}</p>
        <a className="ec-action" href="#home-about">
          {t('Узнать больше')}
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 3v14m-6-6 6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  )
}
