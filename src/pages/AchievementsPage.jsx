import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ClubPhoto from '../components/ClubPhoto.jsx'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { achievements, chronicle, yearPhotos } from '../data/achievements.js'
import { projects } from '../data/projects.js'
import cup from '../media/achievements-cup.webp'
import './AchievementsPage.css'

const published = achievements
  .filter(item => item.publicationApproved && item.year)
  .sort((a, b) => b.year - a.year)
const years = [...new Set(published.map(item => item.year))]
const lead = published.find(item => item.intro)
const coverReport = published.find(item => item.photos?.length)
const stories = chronicle
  .filter(item => item.publicationApproved && item.date)
  .sort((a, b) => b.date.localeCompare(a.date))

function StoryMonth({ date, withYear = false }) {
  const { language } = useLanguage()
  const text = new Intl.DateTimeFormat(language, {
    month: 'long', year: withYear ? 'numeric' : undefined, timeZone: 'UTC',
  }).format(new Date(date))
  return <time dateTime={date}>{text}</time>
}

function ReportGallery({ photos, title }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const start = useRef(null)

  function turn(step) {
    setIndex(current => (current + step + photos.length) % photos.length)
  }

  function swipe(event) {
    if (!start.current) return
    const touch = event.changedTouches[0]
    const x = touch.clientX - start.current.clientX
    const y = touch.clientY - start.current.clientY
    start.current = null
    if (Math.abs(x) > Math.max(44, Math.abs(y) * 1.5)) turn(x < 0 ? 1 : -1)
  }

  return (
    <figure className="ec-awards-album" aria-label={t(title)}>
      <div
        className="ec-awards-print"
        onTouchStart={event => { start.current = event.touches.length === 1 ? event.touches[0] : null }}
        onTouchEnd={swipe}
      >
        {photos.map((photo, i) => (
          <div key={photo.src} aria-hidden={i !== index}>
            <ClubPhoto photo={photo} sizes="(max-width: 850px) 100vw, (max-width: 1260px) 54vw, 650px" />
          </div>
        ))}
      </div>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          <b>{index + 1} / {photos.length}</b> {t(photos[index].caption)}
        </span>
        {photos.length > 1 && (
          <span className="ec-awards-controls" onKeyDown={event => {
            if (event.key === 'ArrowRight') turn(1)
            if (event.key === 'ArrowLeft') turn(-1)
          }}>
            <button type="button" onClick={() => turn(-1)} aria-label={t('Предыдущее фото')}>←</button>
            <button type="button" onClick={() => turn(1)} aria-label={t('Следующее фото')}>→</button>
          </span>
        )}
      </figcaption>
    </figure>
  )
}

function PhotoReport({ entry }) {
  const { t } = useLanguage()
  const date = `${entry.year}-${String(entry.month).padStart(2, '0')}`

  return (
    <RevealSection className="ec-awards-report" id={entry.id} aria-labelledby={`${entry.id}-title`}>
      <div className="ec-container">
        <div className="ec-awards-report-copy">
          <div className="ec-awards-dateline">
            <StoryMonth date={date} withYear />
            {t(entry.label)}
          </div>
          <h2 id={`${entry.id}-title`}>{t(entry.title)}</h2>
          <p>{t(entry.description)}</p>
          <p>{t(entry.detail)}</p>
          <div className="ec-awards-sources">
            {entry.links.map(link => (
              <a key={link.url} href={link.url} className="ec-awards-link">
                {t(link.label)} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        <ReportGallery photos={entry.photos} title={entry.title} />
      </div>
    </RevealSection>
  )
}

function AwardYear({ year, entries }) {
  const { t } = useLanguage()

  return (
    <section className="ec-awards-timeline" aria-labelledby={`year-${year}`}>
      <div className="ec-awards-year ec-container">
        <h2 id={`year-${year}`}><span className="ec-sr-only">{t('Награды')} </span>{year}</h2>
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
      </div>
    </section>
  )
}

const filters = [
  { label: 'Все', matches: () => true },
  { label: 'Проекты', matches: item => item.project },
  { label: 'События клуба', matches: item => !item.project },
]

function StoryMark({ item }) {
  if (item.project) {
    return <ProjectLogo src={projects.find(project => project.id === item.project)?.logo} />
  }

  return <span className={`ec-awards-paper ec-awards-paper--${item.mark}`} aria-hidden="true" />
}

function ChronicleYear({ year, items }) {
  const { t } = useLanguage()
  const photo = yearPhotos[year]

  return (
    <section className="ec-awards-season" aria-labelledby={`season-${year}`}>
      <div className="ec-awards-yearbook">
        <h3 id={`season-${year}`}><span className="ec-sr-only">{t('Хроника')} </span>{year}</h3>
        {photo && (
          <figure>
            <div className="ec-awards-print">
              <ClubPhoto photo={photo} sizes="(max-width: 767px) 100vw, 420px" />
            </div>
            <figcaption>{t(photo.caption)}</figcaption>
          </figure>
        )}
      </div>
      <ol>
        {items.map(item => (
          <li key={item.report}>
            <a href={item.report}>
              <StoryMark item={item} />
              <div>
                <StoryMonth date={item.date} />
                <h4>{t(item.title)}</h4>
              </div>
              <p>{t(item.description)} <span className="ec-sr-only">{t('Публикация в Instagram')}</span></p>
              <span className="ec-awards-open" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

function TeamChronicle() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState(filters[0])
  const visible = stories.filter(filter.matches)
  const seasons = [...new Set(visible.map(item => item.date.slice(0, 4)))]

  return (
    <section className="ec-awards-chronicle ec-container" aria-labelledby="chronicle">
      <header>
        <div>
          <h2 id="chronicle">{t('Хроника команды')}</h2>
          <p>{t('По публикациям Enactus EC и проектов в Instagram')}</p>
        </div>
        <div className="ec-awards-filters" role="group" aria-label={t('Показать в хронике')}>
          {filters.map(option => (
            <button key={option.label} type="button" aria-pressed={filter === option}
              onClick={() => setFilter(option)}>
              {t(option.label)}
            </button>
          ))}
        </div>
      </header>
      {seasons.map(year => (
        <ChronicleYear key={year} year={year} items={visible.filter(item => item.date.startsWith(year))} />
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
            <div className="ec-awards-shortcuts">
              {lead && (
                <a href={`#year-${lead.year}`} className="ec-awards-jump">
                  <span aria-hidden="true">↓</span> {t('К наградам')}
                </a>
              )}
              {coverReport && <a href={`#${coverReport.id}`}>{t(coverReport.title)}</a>}
              {stories.length > 0 && <a href="#chronicle">{t('Хроника')}</a>}
            </div>
          </div>
          <img src={cup} width="1536" height="1024" alt="" fetchPriority="high" />
        </div>
      </header>

      {years.map(year => {
        const entries = published.filter(item => item.year === year)
        const awards = entries.filter(item => !item.photos?.length)
        return (
          <div key={year}>
            {awards.length > 0 && <AwardYear year={year} entries={awards} />}
            {entries.filter(item => item.photos?.length).map(item => <PhotoReport key={item.id} entry={item} />)}
          </div>
        )
      })}
      {stories.length > 0 && <TeamChronicle />}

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
