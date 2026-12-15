import { useLanguage } from '../context/LanguageContext.jsx'
import './TeamCard.css'

export default function TeamCard({ member }) {
  const { t } = useLanguage()
  return (
    <article className="ec-team-card">
      <h4 lang="ru">{member.name}</h4>
      {member.role && <p>{t(member.role)}</p>}
    </article>
  )
}
