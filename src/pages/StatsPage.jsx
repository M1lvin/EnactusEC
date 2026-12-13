import AnimatedCounter from '../components/AnimatedCounter.jsx'
import PageHero from '../components/PageHero.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { stats } from '../data/stats.js'
import './StatsPage.css'

export default function StatsPage() {
  const { t } = useLanguage()
  return (
    <main>
      <PageHero title="В цифрах" intro="Демонстрационные значения. Данные уточняются у клуба." />
      <div className="ec-container ec-page-content ec-stats">
        {stats.map(stat => (
          <AnimatedCounter key={stat.id} value={stat.value} label={t(stat.label)} todo={stat.todo} />
        ))}
      </div>
    </main>
  )
}
