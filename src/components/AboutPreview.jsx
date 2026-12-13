import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { media } from '../data/media.js'
import ClubPhoto from './ClubPhoto.jsx'
import RevealSection from './RevealSection.jsx'
import './AboutPreview.css'

export default function AboutPreview({ text }) {
  const { t } = useLanguage()

  return (
    <RevealSection aria-labelledby="home-about-title">
      <div id="home-about" className="ec-container ec-about-preview">
        <div className="ec-about-copy">
          <h2 id="home-about-title">{t('Что такое Enactus')}</h2>
          <p>{t(text)}</p>
          <div className="ec-about-links">
            <Link to="/about">
              <h3>{t('О клубе')}</h3>
              <span>{t('Узнать об Enactus EC')}</span>
            </Link>
            <Link to="/projects">
              <h3>{t('Наши проекты')}</h3>
              <span>{t('EcoBrew и EasyGO')}</span>
            </Link>
            <Link to="/team">
              <h3>{t('Наша команда')}</h3>
              <span>{t('Студенты Инженерного колледжа')}</span>
            </Link>
          </div>
        </div>
        <ClubPhoto
          photo={media.team}
          className="ec-photo"
          sizes="(max-width: 959px) 100vw, (max-width: 1248px) 53vw, 660px"
        />
      </div>
    </RevealSection>
  )
}
