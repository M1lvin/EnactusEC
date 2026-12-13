import { useLanguage } from '../context/LanguageContext.jsx'
import { teamLifePhotos } from '../data/media.js'
import ClubPhoto from './ClubPhoto.jsx'
import RevealSection from './RevealSection.jsx'
import './TeamLife.css'

export default function TeamLife() {
  const { t } = useLanguage()
  return (
    <RevealSection className="ec-section ec-reveal ec-team-life" aria-labelledby="team-life-title">
      <div className="ec-container">
        <h2 id="team-life-title">{t('Жизнь команды')}</h2>
        <div className="ec-team-life-track" role="group" aria-labelledby="team-life-title" tabIndex={0}>
          {teamLifePhotos.map(photo => (
            <figure key={photo.src}>
              <ClubPhoto photo={photo} />
              <figcaption>{t(photo.caption)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
