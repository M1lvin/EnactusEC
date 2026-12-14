import PageHero from '../components/PageHero.jsx'
import { Link } from 'react-router-dom'
import TeamCard from '../components/TeamCard.jsx'
import ClubPhoto from '../components/ClubPhoto.jsx'
import ActionLink from '../components/ActionLink.jsx'
import { media } from '../data/media.js'
import { advisor, team } from '../data/team.js'
import { site } from '../data/site.js'
import './TeamPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function TeamPage() {
  const { t } = useLanguage()
  return <main><PageHero title="Команда" intro={site.affiliation} /><div className="ec-page ec-page-content">
    <figure className="ec-team-photo"><ClubPhoto photo={media.team} className="ec-photo" priority /><figcaption className="ec-photo-caption">{t('Команда Enactus EC')}</figcaption></figure>
    <section className="ec-team-members" aria-labelledby="team-members"><h2 id="team-members">{t('Люди, которые объединяют идеи')}</h2><p className="ec-intro">{t(site.aboutText)}</p>
      <div className="ec-team-grid">{team.map(member => <TeamCard key={member.name} member={member} />)}</div>
      <p>{t('Список остальных участников уточняется.')}</p>
      <div className="ec-team-advisor">
        <h3>{t(advisor.role)}</h3>
        <p>{t(advisor.description)}</p>
        <Link to={advisor.achievement}>{t('Номинация академического эдвайзера')}</Link>
      </div>
      <div className="ec-actions"><ActionLink to="/join">{t('Стать частью команды')}</ActionLink></div>
    </section>
  </div></main>
}
