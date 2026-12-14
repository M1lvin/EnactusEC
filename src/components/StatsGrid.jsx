import AnimatedCounter from './AnimatedCounter.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { stats } from '../data/stats.js'
import './StatsGrid.css'

export default function StatsGrid() {
  const { t } = useLanguage()
  return (
    <div className="ec-stats">
      {stats.map(({ id, label, value }) => <AnimatedCounter key={id} label={t(label)} value={value} />)}
    </div>
  )
}
