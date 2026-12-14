import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { navigation } from '../data/navigation.js'
import { site } from '../data/site.js'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Layout() {
  const { t } = useLanguage()
  const { pathname, hash } = useLocation()
  const previous = useRef(pathname)
  useEffect(() => {
    const pageChanged = previous.current !== pathname
    previous.current = pathname
    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      if (pageChanged) document.getElementById('content')?.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: 'instant' })
      return
    }
    if (!pageChanged) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('content')?.focus({ preventScroll: true })
  }, [pathname, hash])
  return (
    <div className="ec-site" id="page-top" tabIndex={-1}>
      <a className="ec-skip" href="#content">{t('К содержимому')}</a>
      <Header links={navigation} clubName={site.name} description={site.aboutText} />
      <div id="content" tabIndex={-1}><Outlet /></div>
      <Footer clubName={site.name} contacts={site.contacts} />
    </div>
  )
}
