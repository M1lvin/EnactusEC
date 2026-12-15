import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { getMetadata } from '../data/metadata.js'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { navigation } from '../data/navigation.js'
import { site } from '../data/site.js'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Layout() {
  const { t, language } = useLanguage()
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previous = useRef(key)

  useEffect(() => {
    const { title, ...tags } = getMetadata(pathname, language)
    document.title = title
    for (const [key, content] of Object.entries(tags)) {
      const attr = key.startsWith('og:') ? 'property' : 'name'
      const tag = document.head.querySelector(`meta[${attr}="${key}"]`)
      if (tag) tag.content = content
    }
  }, [pathname, language])

  useEffect(() => {
    const navigated = previous.current !== key
    previous.current = key
    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      if (navigated) document.getElementById('content')?.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: 'instant' })
      return
    }
    if (!navigated || navigationType === 'POP') return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('content')?.focus({ preventScroll: true })
  }, [key, hash, navigationType])
  return (
    <div className="ec-site" id="page-top" tabIndex={-1}>
      <a className="ec-skip" href="#content">{t('К содержимому')}</a>
      <Header links={navigation} clubName={site.name} description={site.aboutText} />
      <div id="content" tabIndex={-1}><Outlet /></div>
      <Footer clubName={site.name} contacts={site.contacts} />
    </div>
  )
}
