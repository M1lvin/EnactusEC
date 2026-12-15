import { useEffect, useState } from 'react'
import { watchMedia } from '../utils/watchMedia.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import './ThemeToggle.css'

export default function ThemeToggle() {
  const { language } = useLanguage()
  const label = language === 'en' ? 'Color theme' : 'Тема оформления'
  const [preference, setPreference] = useState(() => document.documentElement.dataset.themePreference || 'system')

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    function applyTheme() {
      document.documentElement.dataset.themePreference = preference
      document.documentElement.dataset.theme = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference
    }
    applyTheme()
    const unsubscribe = watchMedia(media, applyTheme)
    return unsubscribe
  }, [preference])

  function onChange(event) {
    const next = event.target.value
    setPreference(next)
    try { localStorage.setItem('enactus-theme', next) } catch { /* Выбор работает и без доступа к хранилищу. */ }
  }

  return (
    <div className="ec-theme-toggle" title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {preference === 'light' && <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </>}
        {preference === 'dark' && <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />}
        {preference === 'system' && <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
        </>}
      </svg>
      <select id="theme-preference" aria-label={label} value={preference} onChange={onChange}>
        <option value="light">{language === 'en' ? 'Light' : 'Светлая'}</option>
        <option value="dark">{language === 'en' ? 'Dark' : 'Тёмная'}</option>
        <option value="system">{language === 'en' ? 'System' : 'Как в системе'}</option>
      </select>
    </div>
  )
}
