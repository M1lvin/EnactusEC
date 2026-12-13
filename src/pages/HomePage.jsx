import AboutPreview from '../components/AboutPreview.jsx'
import Hero from '../components/Hero.jsx'
import TeamActivities from '../components/TeamActivities.jsx'
import TeamLife from '../components/TeamLife.jsx'
import { site } from '../data/site.js'

export default function HomePage() {
  return (
    <main className="ec-home">
      <Hero />
      <AboutPreview text={site.aboutText} />
      <TeamActivities />
      <TeamLife />
    </main>
  )
}
