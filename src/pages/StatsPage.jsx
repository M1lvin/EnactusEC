import PageHero from '../components/PageHero.jsx'
import StatsGrid from '../components/StatsGrid.jsx'

export default function StatsPage() {
  return (
    <main>
      <PageHero title="В цифрах" />
      <div className="ec-container ec-page-content">
        <StatsGrid />
      </div>
    </main>
  )
}
