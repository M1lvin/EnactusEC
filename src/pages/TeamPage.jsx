import PageHero from '../components/PageHero.jsx'
import TeamCard from '../components/TeamCard.jsx'
import ClubPhoto from '../components/ClubPhoto.jsx'
import ActionLink from '../components/ActionLink.jsx'
import { media } from '../data/media.js'
import { curator, leadership, teamGroups } from '../data/team.js'
import { site } from '../data/site.js'
import './TeamPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function TeamPage() {
  const { t } = useLanguage()
  return (
    <main>
      <PageHero title="Команда" intro={site.affiliation} />
      <div className="ec-page ec-page-content">
        <figure className="ec-team-photo">
          <ClubPhoto photo={media.team} className="ec-photo" priority />
          <figcaption className="ec-photo-caption">{t('Команда Enactus EC')}</figcaption>
        </figure>

        <section className="ec-team-section" aria-labelledby="team-leadership">
          <h2 id="team-leadership">{t('Руководство клуба')}</h2>
          <ul className="ec-team-leadership" role="list">
            {leadership.map(({ role, name, portrait, framing }) => (
              <li key={name}>
                <figure className="ec-team-profile">
                  <div className="ec-team-portrait">
                    <img {...portrait} style={framing} alt="" loading="lazy" decoding="async" />
                  </div>
                  <figcaption className="ec-team-profile-caption">
                    <span className="ec-team-profile-name" lang="ru">{name}</span>
                    <span className="ec-team-profile-role">{t(role)}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="ec-team-section" aria-labelledby="team-advisors">
          <h2 id="team-advisors">{t('Куратор команды')}</h2>
          <article className="ec-team-curator">
            <ClubPhoto photo={curator.photo} className="ec-team-curator-photo" />
            <div className="ec-team-curator-details">
              <p className="ec-team-curator-role">{t(curator.role)}</p>
              <h3 lang="ru">{curator.name}</h3>
              <p>{t(curator.description)}</p>
              <a href={curator.source}>{t(curator.sourceLabel)}</a>
            </div>
          </article>
        </section>

        <section className="ec-team-section" aria-labelledby="team-members">
          <h2 id="team-members">{t('Участники команды')}</h2>
          {teamGroups.map(({ id, title, members }) => (
            <section key={id} className="ec-team-group" aria-labelledby={`team-group-${id}`}>
              <h3 id={`team-group-${id}`}>{t(title)}</h3>
              <div className="ec-team-grid">
                {members.map(member => <TeamCard key={member.name} member={member} />)}
              </div>
            </section>
          ))}
          <div className="ec-actions"><ActionLink to="/join">{t('Стать частью команды')}</ActionLink></div>
        </section>
      </div>
    </main>
  )
}
