import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { projects } from '../data/projects.js'
import ActionLink from './ActionLink.jsx'
import ClubLogo from './ClubLogo.jsx'
import { ProjectLogo } from './ProjectBrand.jsx'
import './Footer.css'

// TODO: подключить ссылки на профили после подтверждения клуба.
const socialIcons = [
  {
    name: 'Instagram',
    icon: <g fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.6" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
    </g>,
  },
  {
    name: 'Telegram',
    icon: <path d="M2.8 10.5 20.5 3.7c1-.4 1.6.2 1.4 1.3l-3 15.2c-.2 1-.8 1.2-1.6.7l-5-3.8-2.4 2.4c-.3.3-.6.4-.9.4l.4-5.2 9.3-8.4c.4-.4-.1-.5-.5-.3L6.7 13.2l-4.3-1.4c-.9-.3-.9-.9.4-1.3Z" />,
  },
  {
    name: 'WhatsApp',
    icon: <>
      <path d="M3.9 17.1a9.1 9.1 0 1 1 3.5 3.3l-5 1.2 1.5-4.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.7 6.8c.2 0 .4.1.5.4l.9 2.2c.1.2.1.4 0 .6l-.8 1c-.1.1-.1.3 0 .5.7 1.2 2.2 2.7 3.8 3.3.2.1.4.1.6-.1l1-1.2c.2-.2.4-.2.6-.1l2 .9c.3.2.4.3.4.5 0 .7-.3 1.5-.8 1.9-.6.5-1.4.7-2.2.6-2.3-.4-5-2-7.1-4.9-.8-1-1.4-2.2-1.4-3.3 0-1 .4-1.8 1.1-2.3.3-.2.8-.2 1.4 0Z" />
    </>,
  },
]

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
            <ul className="ec-footer-socials">
              {socialIcons.map(({ name, icon }) => (
                <li key={name}>
                  <svg viewBox="0 0 24 24" role="img" aria-label={name} fill="currentColor">
                    <title>{name}</title>
                    {icon}
                  </svg>
                </li>
              ))}
            </ul>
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
