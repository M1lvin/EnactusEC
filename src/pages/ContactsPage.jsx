import PageHero from '../components/PageHero.jsx'
import TodoNotice from '../components/TodoNotice.jsx'
import { site } from '../data/site.js'
import './ContactsPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function ContactsPage() {
  const { t } = useLanguage()
  const { contacts } = site
  return (
    <main>
      <PageHero title="Контакты" intro="Проверить у клуба" />
      <div className="ec-container ec-page-content">
        <div className="ec-contacts">
          <a href={contacts.phone.href}><small>{t('Телефон колледжа')}</small>{contacts.phone.label}</a>
          <a href={contacts.website.href}><small>{t('Сайт колледжа')}</small>{contacts.website.label}</a>
          <a href={contacts.instagram.href}><small>{t('Instagram клуба')}</small>{contacts.instagram.label} ↗</a>
        </div>
        <TodoNotice>{t(contacts.email || 'TODO: почта клуба.')}</TodoNotice>
      </div>
    </main>
  )
}
