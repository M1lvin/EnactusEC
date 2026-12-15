import PageHero from '../components/PageHero.jsx'
import EasyGoPage from './EasyGoPage.jsx'
import EcoBrewPage from './EcoBrewPage.jsx'
import KeepoPage from './KeepoPage.jsx'
import SaktaPage from './SaktaPage.jsx'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects.js'
import './ProjectPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function ProjectPage() {
  const { t } = useLanguage()
  const { id } = useParams()
  const project = projects.find(item => item.id === id)

  if (project?.id === 'easygo') return <EasyGoPage project={project} />
  if (project?.id === 'sakta') return <SaktaPage project={project} />
  if (project?.id === 'ecobrew') return <EcoBrewPage project={project} />
  if (project?.id === 'keepo') return <KeepoPage project={project} />

  return (
    <main>
      <PageHero title="Проект не найден" />
      <div className="ec-page ec-page-content">
        <Link className="ec-project-back" to="/projects">{t('К списку проектов')}</Link>
      </div>
    </main>
  )
}
