import { Link } from 'react-router-dom'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { achievements } from '../data/achievements.js'
import { projects } from '../data/projects.js'
import cup from '../media/achievements-cup.webp'
import './AchievementsPage.css'

const published = achievements
  .filter(item => item.publicationApproved && item.year)
  .sort((a, b) => b.year - a.year)
const years = [...new Set(published.map(item => item.year))]
const lead = published.find(item => item.intro)

function AwardYear({ year, entries }) {
  const { t } = useLanguage()

  return (
    <section className="ec-awards-year ec-container" aria-labelledby={`year-${year}`}>
      <h2 id={`year-${year}`}>{year}</h2>
      {entries.map((entry, index) => (
        <RevealSection
          key={entry.id}
          className="ec-awards-entry"
          aria-labelledby={entry.id}
        >
          {entry.event && entry.event !== entries[index - 1]?.event && (
            <p className="ec-awards-event">{t(entry.event)}</p>
          )}
          <div className="ec-awards-story">
            <p className="ec-awards-label">{t(entry.label)}</p>
            <h3 id={entry.id} className={entry === lead ? 'ec-awards-lead' : undefined}>
              {t(entry.title)}
            </h3>
            <p className="ec-awards-description">{t(entry.description)}</p>
            {entry.report && (
              <a className="ec-awards-link" href={entry.report}>
                {t(entry.reportLabel)} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </RevealSection>
      ))}
    </section>
  )
}

export default function AchievementsPage() {
  const { t } = useLanguage()

  return (
    <main className="ec-awards">
      <header className="ec-awards-hero">
        <div className="ec-container">
          <nav className="ec-breadcrumb" aria-label={t('Хлебные крошки')}>
            <Link to="/">{t('Главная')}</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{t('Достижения')}</span>
          </nav>
          <div className="ec-awards-copy">
            <h1>{t('Достижения')}</h1>
            {lead && <p>{t(lead.intro)}</p>}
            {years.length > 0 && (
              <a href={`#year-${years[0]}`} className="ec-awards-jump">
                <span aria-hidden="true">↓</span> {t('К наградам')}
              </a>
            )}
          </div>
          <img src={cup} width="1536" height="1024" alt="" fetchPriority="high" />
        </div>
      </header>

      {years.length > 0 && (
        <div className="ec-awards-timeline">
          {years.map(year => (
            <AwardYear key={year} year={year} entries={published.filter(item => item.year === year)} />
          ))}
        </div>
      )}

      <section className="ec-awards-projects" aria-labelledby="awards-projects">
        <div className="ec-container">
          <h2 id="awards-projects">
            <Link to="/projects">{t('Наши проекты')} <span aria-hidden="true">↗</span></Link>
          </h2>
          <ul>
            {projects.map(project => (
              <li key={project.id}>
                <Link to={`/projects/${project.id}`}>
                  <ProjectLogo src={project.logo} />
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
