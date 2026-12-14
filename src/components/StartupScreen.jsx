import { useEffect } from 'react'

export default function StartupScreen() {
  useEffect(() => {
    const screen = document.getElementById('startup-screen')
    const root = document.getElementById('root')
    if (!screen || screen.hasAttribute('data-ready')) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled = false
    let openingTimer
    const deadline = setTimeout(reveal, 1500)

    function reveal() {
      if (cancelled || screen.hasAttribute('data-ready')) return
      clearTimeout(deadline)
      root.inert = false
      screen.setAttribute('aria-hidden', 'true')
      if (motion.matches) {
        screen.remove()
      } else {
        screen.setAttribute('data-ready', '')
        setTimeout(() => screen.remove(), 340)
      }
    }

    function finishLoading() {
      if (cancelled || screen.hasAttribute('data-ready') || !screen.isConnected) return
      // Allow the wordmark to appear on fast loads without adding time to slow loads.
      const remaining = motion.matches ? 0 : Math.max(0, 420 - performance.now())
      if (remaining > 0) openingTimer = setTimeout(reveal, remaining)
      else reveal()
    }

    const hero = root.querySelector('.ec-home-hero img')
    if (hero && !hero.complete) {
      hero.decode().then(finishLoading, finishLoading)
    } else {
      queueMicrotask(finishLoading)
    }

    return () => {
      cancelled = true
      clearTimeout(deadline)
      clearTimeout(openingTimer)
    }
  }, [])

  return null
}
