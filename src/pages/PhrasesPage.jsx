import { useEffect, useState } from 'react'
import { watchMedia } from '../utils/watchMedia.js'
import PageHero from '../components/PageHero.jsx'
import { phrases } from '../data/phrases.js'
import './PhrasesPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function PhrasesPage() {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(() => document.hidden)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [resumed, setResumed] = useState(false)
  const automatic = !paused && !hidden && !reduced && (resumed || (!hovered && !focused))

  function togglePlayback() {
    setResumed(paused)
    setPaused(!paused)
  }

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => setReduced(motion.matches)
    const onVisibility = () => setHidden(document.hidden)
    const unsubscribe = watchMedia(motion, onMotion)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      unsubscribe()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    if (!automatic || phrases.length < 2) return
    const timer = setInterval(() => setIndex(current => (current + 1) % phrases.length), 6000)
    return () => clearInterval(timer)
  }, [automatic])

  return (
    <main>
      <PageHero title="Слова, которые объединяют" />
      <div className="ec-container ec-page-content ec-phrase-rotator"
        onPointerEnter={event => {
          if (event.pointerType !== 'touch') {
            setHovered(true)
            setResumed(false)
          }
        }}
        onPointerLeave={() => setHovered(false)}
        onFocusCapture={() => { setFocused(true); setResumed(false) }}
        onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
        <div className="ec-phrases" aria-live={automatic ? 'off' : 'polite'} aria-atomic="true">
          {phrases.map((phrase, position) => (
            <blockquote key={phrase.id} hidden={position !== index}>
              <span lang={phrase.lang}>{t(phrase.text)}</span>{phrase.translation && <span> ({t(phrase.translation)})</span>}
            </blockquote>
          ))}
        </div>
        <div className="ec-phrase-controls">
          <button type="button" onClick={() => setIndex(current => (current + 1) % phrases.length)}>{t('Следующая фраза')} <span aria-hidden="true">→</span></button>
          {reduced
            ? <small>{t('Автосмена отключена по настройке уменьшения движения.')}</small>
            : <button type="button" aria-pressed={paused} onClick={togglePlayback}>{paused ? t('Продолжить') : t('Пауза')}</button>}
        </div>
      </div>
    </main>
  )
}
