import { useEffect } from 'react'

export default function StartupScreen() {
  useEffect(() => {
    const screen = document.getElementById('startup-screen')
    const root = document.getElementById('root')
    if (!screen || screen.hasAttribute('data-ready')) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled = false

    queueMicrotask(() => {
      if (cancelled) return
      root.removeAttribute('inert')
      window.dispatchEvent(new Event('enactus-ready'))
      screen.setAttribute('aria-hidden', 'true')
      if (motion.matches) {
        screen.remove()
      } else {
        screen.setAttribute('data-ready', '')
        setTimeout(() => screen.remove(), 160)
      }
    })

    return () => {
      cancelled = true
    }
  }, [])

  return null
}
