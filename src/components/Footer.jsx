import { Link } from 'react-router-dom'
import TodoNotice from './TodoNotice.jsx'
import ClubLogo from './ClubLogo.jsx'
import { navigation } from '../data/navigation.js'
import './Footer.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Footer({ clubName, contacts, showContacts = true }) {
  const { t } = useLanguage()
  function goToTop() {
    document.getElementById('page-top')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <footer className="ec-footer" id={showContacts ? 'contacts' : undefined}>
    <div className="ec-container">
      <div className="ec-footer-top"><Link to="/" aria-label={`${clubName} — ${t('Главная')}`}><ClubLogo alt={clubName} dark /></Link><Link className="ec-action" to="/join">{t('Присоединиться')} <span aria-hidden="true">↗</span></Link></div>
      <div className="ec-footer-grid">
        {showContacts && <div><h2>{clubName}</h2><p>{t(contacts.address)}</p><a className="ec-social-link" href={contacts.instagram.href}>Instagram · {contacts.instagram.label} <span aria-hidden="true">↗</span></a></div>}
        <nav aria-label={t('Навигация в подвале')}><h2>{t('О клубе')}</h2>{navigation.filter(link => link.id !== 'join').map(link => <Link key={link.id} to={link.to}>{t(link.label)}</Link>)}</nav>
        {showContacts && <div><h2>{t('Контакты')}</h2><div className="ec-contact-links"><span>{t('Телефон колледжа')}</span><a href={contacts.phone.href}>{contacts.phone.label}</a><a href={contacts.website.href}>{contacts.website.label}</a><small>{t('Контакты необходимо проверить у клуба.')}</small></div><TodoNotice>{t(contacts.email || 'TODO: почта клуба.')}</TodoNotice></div>}
      </div>
      <div className="ec-footer-bottom"><TodoNotice>{t(contacts.legal || 'TODO: юридическая строка и копирайт.')}</TodoNotice><button className="ec-back-top" type="button" onClick={goToTop}>{t('Наверх')} <span aria-hidden="true">↑</span></button></div>
    </div>
  </footer>
}
