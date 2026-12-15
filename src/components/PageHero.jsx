import { Link } from 'react-router-dom'
import './PageHero.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function PageHero({ title, titleIcon, intro, children }) {
  const { t } = useLanguage()
  title = t(title)
  return <>
    <header className="ec-page-hero"><div className="ec-container">
      <p className="ec-kicker">Enactus EC</p><h1>{titleIcon}{title}</h1>
      {intro && <p className="ec-intro">{t(intro)}</p>}{children}
    </div></header>
    <nav className="ec-breadcrumb ec-container" aria-label={t('Хлебные крошки')}><Link to="/">{t('Главная')}</Link><span aria-hidden="true"> / </span><span aria-current="page">{title}</span></nav>
  </>
}
