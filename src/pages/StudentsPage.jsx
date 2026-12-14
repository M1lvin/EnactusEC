import { useState } from 'react'
import { Link } from 'react-router-dom'
import ClubPhoto from '../components/ClubPhoto.jsx'
import { ProjectLogo } from '../components/ProjectBrand.jsx'
import RevealSection from '../components/RevealSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { media, teamLifePhotos } from '../data/media.js'
import { projects } from '../data/projects.js'
import { site } from '../data/site.js'
import { students } from '../data/students.js'
import './StudentsPage.css'

const ecoBrew = projects.find(project => project.id === 'ecobrew')
const { instagram } = site.contacts

function Arrow({ direction = 'up' }) {
  return (
    <svg className={`students-arrow students-arrow--${direction}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  )
}

function StudentsHero({ copy }) {
  const { t } = useLanguage()
  return (
    <header className="students-hero">
      <div className="ec-container">
        <nav className="students-crumb" aria-label={t('Хлебные крошки')}>
          <Link to="/">{t('Главная')}</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{t('Студенты')}</span>
        </nav>
        <div className="students-intro">
          <h1>{copy.title} <span>{copy.club}</span></h1>
          <p>{copy.intro}</p>
          <div className="students-actions">
            <a className="ec-action" href="#activities">{copy.activities}<Arrow direction="down" /></a>
            <a className="students-link" href="#join">{copy.join}</a>
          </div>
        </div>
      </div>
      <div className="students-cover">
        <img src={ecoBrew.image} alt={t(ecoBrew.imageAlt)} fetchPriority="high" width="1440" height="961" />
        <svg className="students-rays" viewBox="0 0 70 60" aria-hidden="true">
          <path d="M22 48 2 44Q0 39 5 39L23 45ZM35 32 9 10Q7 5 12 6L38 29ZM53 22 50 2Q52-2 56 2L57 22Z" />
        </svg>
      </div>
    </header>
  )
}

function Activities({ copy, onPick }) {
  return (
    <RevealSection className="ec-section ec-reveal students-activities" aria-labelledby="activities">
      <div className="ec-container students-spread">
        <div className="students-choices">
          <h2 id="activities">{copy.activities}</h2>
          <p>{copy.choose}</p>
          <ul>
            {copy.ideas.map(idea => (
              <li key={idea.id}>
                <a href="#join" aria-labelledby={`idea-${idea.id}`} onClick={() => onPick(idea.id)}>
                  <h3 id={`idea-${idea.id}`}>{idea.title}<Arrow direction="next" /></h3>
                  <p>{idea.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="students-prints">
          <ClubPhoto photo={teamLifePhotos[0]} />
          <ClubPhoto photo={media.teamApplause} />
        </div>
      </div>
    </RevealSection>
  )
}

function StudentProjects({ copy }) {
  const { t } = useLanguage()
  return (
    <RevealSection aria-labelledby="students-projects">
      <div className="ec-container students-projects">
        <h2 id="students-projects">{copy.projects}</h2>
        <ul>
          {projects.map(project => (
            <li key={project.id}>
              <Link to={`/projects/${project.id}`} aria-labelledby={`students-${project.id}`}>
                <ProjectLogo src={project.logo} />
                <h3 id={`students-${project.id}`}>{project.wordmark?.join('') || project.name}</h3>
                <p>
                  {t(project.description)}
                  {project.statusNote && <strong>{t(project.statusNote)}</strong>}
                </p>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <Link className="students-link" to="/team">{copy.team}<Arrow /></Link>
      </div>
    </RevealSection>
  )
}

function CopyMessage({ message, copy }) {
  const [status, setStatus] = useState('copy')

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }

  return (
    <>
      <button className="students-copy" type="button" onClick={copyMessage}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {status === 'copied' ? <path d="m4 12 5 5L20 6" /> : <>
            <rect x="8" y="8" width="12" height="13" rx="2" />
            <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
          </>}
        </svg>
        <span aria-live="polite">{status === 'copied' ? copy.copied : copy.copy}</span>
      </button>
      {status === 'manual' && <p role="status">{copy.manual}</p>}
    </>
  )
}

function HowToJoin({ copy, topic, onPick }) {
  const message = copy.ideas.find(idea => idea.id === topic)?.message ?? copy.message
  return (
    <RevealSection className="ec-section ec-reveal students-join" aria-labelledby="students-join-title">
      <div className="ec-container students-spread" id="join">
        <div className="students-contact">
          <h2 id="students-join-title">{copy.join}</h2>
          <p>{copy.contact}</p>
        </div>
        <div className="students-note">
          <h3>{copy.draft}</h3>
          <div className="students-topics" role="group" aria-label={copy.topic}>
            {[{ id: '', topic: copy.undecided }, ...copy.ideas].map(idea => (
              <button key={idea.id} type="button" aria-pressed={idea.id === topic} onClick={() => onPick(idea.id)}>
                {idea.topic}
              </button>
            ))}
          </div>
          <p className="students-message" aria-live="polite">{message}</p>
          <CopyMessage key={message} message={message} copy={copy} />
        </div>
        <div className="students-contact-actions">
          <a className="ec-action" href={instagram.href} target="_blank" rel="noopener noreferrer">
            {copy.instagram}<Arrow />
          </a>
          <Link className="students-link" to="/join" aria-describedby="students-demo">{copy.form}</Link>
          <p id="students-demo">{copy.demo}</p>
        </div>
      </div>
    </RevealSection>
  )
}

export default function StudentsPage() {
  const { language } = useLanguage()
  const [topic, setTopic] = useState('')
  const copy = students[language]

  return (
    <main className="ec-students">
      <StudentsHero copy={copy} />
      <Activities copy={copy} onPick={setTopic} />
      <StudentProjects copy={copy} />
      <HowToJoin copy={copy} topic={topic} onPick={setTopic} />
    </main>
  )
}
