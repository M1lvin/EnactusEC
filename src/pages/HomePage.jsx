import AboutPreview from '../components/AboutPreview.jsx'
import Hero from '../components/Hero.jsx'
import TeamActivities from '../components/TeamActivities.jsx'
import TeamLife from '../components/TeamLife.jsx'
import { site } from '../data/site.js'
import { featuredReel } from '../data/media.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import ClubPhoto from '../components/ClubPhoto.jsx'
import RevealSection from '../components/RevealSection.jsx'
import './HomePage.css'

export default function HomePage() {
  const { t } = useLanguage()
  return (
    <main className="ec-home">
      <Hero />
      <div className="ec-home-content">
        <AboutPreview text={site.aboutText} />
        <TeamActivities />
        <TeamLife />
        <RevealSection className="ec-section ec-reveal ec-featured-reel" aria-labelledby="home-reel-title">
          <div className="ec-container">
            <a className="ec-featured-reel-link" href={featuredReel.url} target="_blank" rel="noopener noreferrer">
              <div className="ec-featured-reel-cover">
                <ClubPhoto photo={featuredReel.cover} sizes="(max-width: 767px) 100vw, (max-width: 1248px) 60vw, 720px" />
              </div>
              <div className="ec-featured-reel-copy">
                <time dateTime="PT37S">{featuredReel.duration}</time>
                <h2 id="home-reel-title">{t(featuredReel.title)}</h2>
                <span className="ec-featured-reel-action">
                  <span aria-hidden="true" className="ec-featured-reel-play" />
                  {t('Смотреть в Instagram')}
                </span>
              </div>
            </a>
          </div>
        </RevealSection>
      </div>
    </main>
  )
}
