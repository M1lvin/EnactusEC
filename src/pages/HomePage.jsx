import AboutPreview from '../components/AboutPreview.jsx'
import Hero from '../components/Hero.jsx'
import TeamActivities from '../components/TeamActivities.jsx'
import TeamLife from '../components/TeamLife.jsx'
import { site } from '../data/site.js'
import { featuredReel } from '../data/media.js'
import { joinPhoto } from '../data/join.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import ClubPhoto from '../components/ClubPhoto.jsx'
import RevealSection from '../components/RevealSection.jsx'
import SectionDivider from '../components/SectionDivider.jsx'
import JoinForm from '../components/JoinForm.jsx'
import StatsGrid from '../components/StatsGrid.jsx'
import './HomePage.css'

export default function HomePage() {
  const { t } = useLanguage()
  return (
    <main className="ec-home">
      <Hero />
      <div className="ec-home-content">
        <SectionDivider />
        <AboutPreview text={site.aboutText} />
        <SectionDivider />
        <RevealSection className="ec-section ec-reveal ec-home-stats" aria-labelledby="home-stats-title">
          <div className="ec-container">
            <h2 id="home-stats-title">{t('В цифрах')}</h2>
            <p>{t(site.mission || site.enactusInPractice)}</p>
            <StatsGrid />
          </div>
        </RevealSection>
        <SectionDivider />
        <div className="ec-home-team-story">
          <TeamActivities />
          <TeamLife />
        </div>
        <SectionDivider />
        <RevealSection className="ec-section ec-reveal ec-featured-reel" aria-labelledby="home-reel-title">
          <div className="ec-container">
            <h2 id="home-reel-title">{t(featuredReel.title)}</h2>
            <a className="ec-featured-reel-link" href={featuredReel.url} target="_blank" rel="noopener noreferrer">
              <div className="ec-featured-reel-cover">
                <ClubPhoto photo={featuredReel.cover} sizes="(max-width: 760px) calc(100vw - 40px), 720px" />
                <span aria-hidden="true" className="ec-featured-reel-play" />
                <time dateTime="PT37S">{featuredReel.duration}</time>
              </div>
              <span className="ec-featured-reel-action">{t('Смотреть в Instagram')}</span>
            </a>
          </div>
        </RevealSection>
        <SectionDivider />
        <RevealSection className="ec-section ec-reveal ec-home-join" aria-labelledby="home-join-title">
          <div className="ec-container ec-home-join-layout">
            <div className="ec-home-join-copy">
              <h2 id="home-join-title">{t('Стать частью Enactus EC')}</h2>
              <JoinForm />
            </div>
            <figure className="ec-home-join-photo">
              <ClubPhoto photo={joinPhoto} />
            </figure>
          </div>
        </RevealSection>
      </div>
    </main>
  )
}
