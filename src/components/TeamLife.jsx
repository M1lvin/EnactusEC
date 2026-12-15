import { useEffect, useRef, useState } from 'react'
import { watchMedia } from '../utils/watchMedia.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { teamLifeAlternates, teamLifePhotos } from '../data/media.js'
import ClubPhoto from './ClubPhoto.jsx'
import RevealSection from './RevealSection.jsx'
import './TeamLife.css'

function switchFrame(frames, index) {
  return frames.map((alternate, position) => position === index ? !alternate : alternate)
}

export default function TeamLife() {
  const { t } = useLanguage()
  const track = useRef(null)
  const nextCard = useRef(0)
  const [alternateFrames, setAlternateFrames] = useState(() => teamLifePhotos.map(() => false))
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReduced(motion.matches)
    // Keep manual controls available when visibility cannot be observed.
    if (typeof IntersectionObserver !== 'function') return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(track.current)
    const unsubscribe = watchMedia(motion, syncMotion)
    return () => {
      observer.disconnect()
      unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!visible || hovered || reduced) return
    const timer = setInterval(() => {
      if (document.hidden || track.current?.contains(document.activeElement)) return
      const index = nextCard.current
      nextCard.current = (index + 1) % teamLifePhotos.length
      setAlternateFrames(frames => switchFrame(frames, index))
    }, 5000)
    return () => clearInterval(timer)
  }, [visible, hovered, reduced])

  return (
    <RevealSection className="ec-section ec-reveal ec-team-life" aria-labelledby="team-life-title">
      <div className="ec-container">
        <h2 id="team-life-title">{t('Жизнь команды')}</h2>
        <div
          ref={track}
          className="ec-team-life-track"
          role="group"
          aria-labelledby="team-life-title"
          onPointerEnter={event => { if (event.pointerType !== 'touch') setHovered(true) }}
          onPointerLeave={() => setHovered(false)}
        >
          {teamLifePhotos.map((photo, index) => {
            const alternate = alternateFrames[index]
            const currentPhoto = alternate ? teamLifeAlternates[index] : photo
            return (
              <figure key={photo.src}>
                <div className="ec-team-life-frame" aria-hidden={alternate} data-active={!alternate}>
                  <ClubPhoto photo={photo} />
                </div>
                <div className="ec-team-life-frame" aria-hidden={!alternate} data-active={alternate}>
                  <ClubPhoto photo={teamLifeAlternates[index]} />
                </div>
                <button
                  type="button"
                  className="ec-team-life-switch"
                  aria-label={`${t('Сменить кадр')} — ${t(photo.caption)}`}
                  aria-describedby={`team-life-photo-${index}`}
                  onClick={() => setAlternateFrames(frames => switchFrame(frames, index))}
                />
                <span className="ec-sr-only" id={`team-life-photo-${index}`}>{t(currentPhoto.alt)}</span>
                <figcaption>{t(photo.caption)}</figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </RevealSection>
  )
}
