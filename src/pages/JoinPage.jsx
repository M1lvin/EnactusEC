import PageHero from '../components/PageHero.jsx'
import ClubPhoto from '../components/ClubPhoto.jsx'
import JoinForm from '../components/JoinForm.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { media } from '../data/media.js'
import './JoinPage.css'

export default function JoinPage() {
  const { t } = useLanguage()
  return (
    <main>
      <PageHero title="Присоединиться" intro="Стать частью Enactus EC" />
      <div className="ec-page ec-page-content ec-join-layout">
        <div>
          <h2>{t('Начнём со знакомства')}</h2>
          <JoinForm />
        </div>
        <aside className="ec-join-aside">
          <ClubPhoto photo={media.clubPoster} className="ec-photo" />
          <p className="ec-photo-caption">{t('Клубный постер Enactus EC')}</p>
        </aside>
      </div>
    </main>
  )
}
