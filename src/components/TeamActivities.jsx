import { useLanguage } from '../context/LanguageContext.jsx'
import RevealSection from './RevealSection.jsx'
import './TeamActivities.css'

const activities = [
  {
    title: 'Выступаем на выставках',
    text: 'Представляем студенческие проекты и знакомимся с идеями других команд на Pre-EXPO и EXPO Enactus.',
    icon: 'M3 3h18v12H3z M12 15v6 M8 21h8 M7 11l3-3 3 2 4-4',
  },
  {
    title: 'Учимся друг у друга',
    text: 'Обмениваемся опытом на встречах и тимбилдингах, вместе превращаем идеи в проекты.',
    icon: 'M12 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z M6 20v-2a6 6 0 0 1 12 0v2 M5 7a2 2 0 0 0 0 4 M19 7a2 2 0 0 1 0 4 M2 19v-2a4 4 0 0 1 3-4 M22 19v-2a4 4 0 0 0-3-4',
  },
  {
    title: 'Фан-клуб сборной',
    text: 'Наш фан-клуб поддерживает национальную сборную Кыргызстана.',
    icon: 'M5 22V3 M5 4c5-4 9 4 14 0v11c-5 4-9-4-14 0',
  },
]

export default function TeamActivities() {
  const { t } = useLanguage()
  return (
    <RevealSection className="ec-section ec-reveal ec-team-activities" aria-labelledby="team-activities-title">
      <div className="ec-container">
        <h2 id="team-activities-title">{t('Что мы делаем вместе')}</h2>
        <ul>
          {activities.map(({ title, text, icon }) => (
            <li key={title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icon} />
              </svg>
              <div>
                <h3>{t(title)}</h3>
                <p>{t(text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}
