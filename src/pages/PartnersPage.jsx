import PageHero from '../components/PageHero.jsx'
import TodoNotice from '../components/TodoNotice.jsx'
import { partners } from '../data/partners.js'
import './PartnersPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function PartnersPage() {
  const { t } = useLanguage()
  return (
    <main>
      <PageHero title="Партнёрам" /><div className="ec-page ec-page-content">
      <section className="ec-partners-section" aria-labelledby="partners-list">
        <h2 id="partners-list">{t('Наши партнёры')}</h2>
        {partners.length ? <div className="ec-partners-grid">{partners.map(partner => (
          <article className="ec-partner-card" key={partner.id}>
            <h3>{partner.name || t('Название уточняется')}</h3>
            {!partner.name && <TodoNotice>{t('TODO: название партнёра.')}</TodoNotice>}
            {partner.logo ? <img src={partner.logo} alt={partner.name || t('Логотип партнёра')} loading="lazy" /> : <TodoNotice>{t('TODO: логотип партнёра.')}</TodoNotice>}
            {partner.url ? <a href={partner.url}>{t('Сайт партнёра')}</a> : <TodoNotice>{t('TODO: ссылка на сайт партнёра.')}</TodoNotice>}
          </article>
        ))}</div> : <TodoNotice>Партнёры уточняются</TodoNotice>}
      </section>
      <section className="ec-partners-section" aria-labelledby="sponsorship">
        <h2 id="sponsorship">Как стать спонсором</h2>
        <TodoNotice>{t('TODO: условия спонсорства уточняются у клуба.')}</TodoNotice>
      </section>
    </div></main>
  )
}
