import { useLanguage } from '../context/LanguageContext.jsx'
import './TeamCard.css'

export default function TeamCard({ member }) {
  const { t } = useLanguage()
  if (!member.publicationApproved || !member.name) return null

  return (
    <article className="ec-team-card">
      <h3>{member.name}</h3>
      {member.photo && <img src={member.photo} alt="" loading="lazy" />}
      {member.role && <p>{t(member.role)}</p>}
    </article>
  )
}
