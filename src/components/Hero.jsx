import { useState } from 'react'
import ClubPhoto from './ClubPhoto.jsx'
import { media } from '../data/media.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import './Hero.css'

export default function Hero() {
  const [photoReady, setPhotoReady] = useState(false)
  const { t } = useLanguage()
  return (
    <section className="ec-home-hero" aria-labelledby="hero-title" data-photo-ready={photoReady}
      onLoadCapture={() => setPhotoReady(true)} onErrorCapture={() => setPhotoReady(true)}>
      <ClubPhoto photo={media.team} className="ec-hero-photo" priority />
      <div className="ec-hero-panel">
        <div className="ec-hero-bands" aria-hidden="true">
          <i className="band-yellow" /><i className="band-white" />
          <i className="band-gray" /><i className="band-gold" />
        </div>
        <h1 id="hero-title">{t('В Enactus EC мы учимся друг у друга и вместе превращаем студенческие идеи в проекты.')}</h1>
        <a className="ec-action" href="#home-about">{t('Узнать больше')}</a>
      </div>
    </section>
  )
}
