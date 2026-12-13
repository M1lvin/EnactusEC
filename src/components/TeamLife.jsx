import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { teamLifeAlternates, teamLifePhotos } from '../data/media.js'
import ClubPhoto from './ClubPhoto.jsx'
import RevealSection from './RevealSection.jsx'
import './TeamLife.css'

export default function TeamLife() {
  const { t } = useLanguage()
  const track = useRef(null)
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const frameCount = teamLifePhotos.length * 2

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReduced(motion.matches)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(track.current)
    motion.addEventListener('change', syncMotion)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', syncMotion)
    }
  }, [])

  useEffect(() => {
    if (!visible || paused || reduced) return
    const timer = setInterval(() => {
      if (!document.hidden) setStep(value => (value + 1) % frameCount)
    }, 5000)
    return () => clearInterval(timer)
  }, [visible, paused, reduced, frameCount])

  return (
    <RevealSection className="ec-section ec-reveal ec-team-life" aria-labelledby="team-life-title">
      <div className="ec-container">
        <div className="ec-team-life-heading">
          <h2 id="team-life-title">{t('Жизнь команды')}</h2>
          <div className="ec-team-life-controls">
            <button type="button" onClick={() => setStep(value => (value + 1) % frameCount)}>{t('Следующее фото')}</button>
            {!reduced && (
              <button type="button" onClick={() => setPaused(value => !value)}>{t(paused ? 'Продолжить фото' : 'Пауза фото')}</button>
            )}
          </div>
        </div>
        <div ref={track} className="ec-team-life-track" role="group" aria-labelledby="team-life-title" tabIndex={0}>
          {teamLifePhotos.map((photo, index) => {
            const alternate = step > index && step <= index + teamLifePhotos.length
            return (
              <figure key={photo.src}>
                <div className="ec-team-life-frame" aria-hidden={alternate} data-active={!alternate}>
                  <ClubPhoto photo={photo} />
                </div>
                <div className="ec-team-life-frame" aria-hidden={!alternate} data-active={alternate}>
                  <ClubPhoto photo={teamLifeAlternates[index]} />
                </div>
                <figcaption>{t(photo.caption)}</figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </RevealSection>
  )
}
