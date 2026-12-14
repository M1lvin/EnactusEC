import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { projects } from '../data/projects.js'
import ActionLink from './ActionLink.jsx'
import ClubLogo from './ClubLogo.jsx'
import { ProjectLogo } from './ProjectBrand.jsx'
import './Footer.css'

export default function Footer({ clubName, contacts }) {
  const { t } = useLanguage()

  function goToTop() {
    document.getElementById('page-top')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <footer className="ec-footer" id="contacts">
      <div className="ec-container">
        <div className="ec-footer-top">
          <Link className="ec-footer-logo" to="/" aria-label={`${clubName} — ${t('Главная')}`}>
            <ClubLogo alt={clubName} dark />
          </Link>
          <ActionLink to="/join">{t('Присоединиться')}</ActionLink>
        </div>

        <div className="ec-footer-grid">
          <div>
            <h2>{t('Адрес клуба')}</h2>
            <address className="ec-footer-address">
              {contacts.addressLines.map(line => <div key={line}>{t(line)}</div>)}
            </address>
          </div>

          <nav aria-label={t('Навигация в подвале')}>
            <h2><Link to="/about">{t('О клубе')}</Link></h2>
            <ul className="ec-footer-nav">
              <li><Link to="/team">{t('Команда')}</Link></li>
              <li><Link to="/achievements">{t('Достижения')}</Link></li>
              <li><Link to="/partners">{t('Партнёрам')}</Link></li>
            </ul>
            <h2><Link to="/projects">{t('Проекты')}</Link></h2>
            <ul className="ec-footer-nav">
              {projects.map(project => (
                <li key={project.id}>
                  <Link to={`/projects/${project.id}`}>
                    <ProjectLogo src={project.logo} />{project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2><Link to="/about/contacts">{t('Контакты')}</Link></h2>
            <dl className="ec-footer-contacts">
              <dt>{t('Телефон колледжа')}</dt>
              <dd><a href={contacts.phone.href}>{contacts.phone.label}</a></dd>
              <dt>{t('Сайт колледжа')}</dt>
              <dd><a href={contacts.website.href}>{contacts.website.label}</a></dd>
            </dl>
            {contacts.email && <p>{contacts.email}</p>}
            <h3 className="ec-footer-social-title">{t('Социальные сети')}</h3>
            <a className="ec-footer-social" href={contacts.instagram.href} aria-label={t('Instagram клуба')}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.1" />
                <circle cx="17.6" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <div className="ec-footer-bottom">
          <small>{t(contacts.legal || 'Enactus EC · Инженерный колледж Light Academy')}</small>
          <button type="button" onClick={goToTop}>{t('Наверх')} <span aria-hidden="true">↑</span></button>
        </div>
      </div>
    </footer>
  )
}
