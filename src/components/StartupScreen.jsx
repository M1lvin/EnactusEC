import { useEffect } from 'react'

export default function StartupScreen() {
  useEffect(() => {
    const screen = document.getElementById('startup-screen')
    const root = document.getElementById('root')
    if (!screen || screen.hasAttribute('data-ready')) return

    let cancelled = false
    const timer = setTimeout(reveal, 1500)

    function reveal() {
      if (cancelled || screen.hasAttribute('data-ready')) return
      clearTimeout(timer)
      root.inert = false
      screen.setAttribute('aria-hidden', 'true')
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        screen.remove()
      } else {
        screen.setAttribute('data-ready', '')
        setTimeout(() => screen.remove(), 250)
      }
    }

    const hero = root.querySelector('.ec-home-hero img')
    if (hero && !hero.complete) {
      hero.decode().then(reveal, reveal)
    } else {
      queueMicrotask(reveal)
    }

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [])

  return null
}
