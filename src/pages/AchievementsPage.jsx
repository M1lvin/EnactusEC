import PageHero from '../components/PageHero.jsx'
import TodoNotice from '../components/TodoNotice.jsx'
import { achievements } from '../data/achievements.js'
import './AchievementsPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function AchievementsPage() {
  const { t } = useLanguage()
  const years = [...new Set(achievements.map(item => item.year))].sort((a, b) => (b ?? 0) - (a ?? 0))

  return (
    <main>
      <PageHero title="Достижения" /><div className="ec-page ec-page-content">
      {!achievements.length && <TodoNotice>{t('TODO: достижения уточняются у клуба.')}</TodoNotice>}
      {years.map(year => (
        <section className="ec-achievement-year" key={year ?? 'unknown'} aria-labelledby={`achievements-${year ?? 'unknown'}`}>
          <h2 id={`achievements-${year ?? 'unknown'}`}>{year ?? t('Год уточняется')}</h2>
          {year == null && <TodoNotice>{t('TODO: подтвердить год у клуба.')}</TodoNotice>}
          <div className="ec-achievement-list">
            {achievements.filter(item => item.year === year).map(item => (
              <article className="ec-achievement" key={item.id}>
                <h3>{item.title || t('Достижение уточняется')}</h3>
                {item.event ? <p className="ec-achievement-event">{item.event}</p> : <TodoNotice>{t('TODO: мероприятие уточняется.')}</TodoNotice>}
                {item.description ? <p>{t(item.description)}</p> : <TodoNotice>{t('TODO: описание достижения уточняется.')}</TodoNotice>}
                {!item.publicationApproved && <TodoNotice>{t('TODO: подтвердить формулировки у клуба; нужно согласие на публикацию имени.')}</TodoNotice>}
              </article>
            ))}
          </div>
        </section>
      ))}
    </div></main>
  )
}
