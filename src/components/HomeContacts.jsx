import RevealSection from './RevealSection.jsx'
import SectionTitle from './SectionTitle.jsx'
import TodoNotice from './TodoNotice.jsx'
import './HomeContacts.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function HomeContacts({ contacts }) {
  const { t } = useLanguage()
  return (
    <RevealSection aria-labelledby="home-contacts"><div className="ec-container">
      <SectionTitle title={<span id="home-contacts">{t('Контакты')}</span>} description={t('Проверить у клуба')} />
      <div className="ec-home-contacts">
        <a href={contacts.phone.href}><small>{t('Телефон колледжа')}</small>{contacts.phone.label}</a>
        <a href={contacts.website.href}><small>{t('Сайт колледжа')}</small>{contacts.website.label}</a>
        <a href={contacts.instagram.href}><small>{t('Instagram клуба')}</small>{contacts.instagram.label} ↗</a>
      </div>
      <TodoNotice>{t(contacts.email || 'TODO: почта клуба.')}</TodoNotice>
    </div></RevealSection>
  )
}
