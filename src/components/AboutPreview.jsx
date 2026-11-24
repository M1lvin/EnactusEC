import { Link } from 'react-router-dom'
import RevealSection from './RevealSection.jsx'
import ClubPhoto from './ClubPhoto.jsx'
import { media } from '../data/media.js'
import './AboutPreview.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function AboutPreview({ text }) {
  const { t } = useLanguage()
  return <RevealSection aria-labelledby="home-about"><div className="ec-container ec-about-preview">
    <div><h2 id="home-about">{t('Что нас объединяет')}</h2><p>{t(text)}</p>
      <div className="ec-about-links">
        <Link to="/about"><h3>{t('О клубе')}</h3><span>{t('Узнать об Enactus EC')}</span><b aria-hidden="true">↗</b></Link>
        <Link to="/projects"><h3>{t('Наши проекты')}</h3><span>EcoBrew и EasyGO</span><b aria-hidden="true">↗</b></Link>
        <Link to="/team"><h3>{t('Наша команда')}</h3><span>{t('Студенты Инженерного колледжа')}</span><b aria-hidden="true">↗</b></Link>
      </div>
    </div>
    <figure><ClubPhoto photo={media.teamPoster} className="ec-photo" /><figcaption className="ec-photo-caption">{t('Enactus EC · Инженерный колледж Light Academy')}</figcaption></figure>
  </div></RevealSection>
}
