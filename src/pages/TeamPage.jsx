import PageHero from '../components/PageHero.jsx'
import TeamCard from '../components/TeamCard.jsx'
import ClubPhoto from '../components/ClubPhoto.jsx'
import ActionLink from '../components/ActionLink.jsx'
import { media } from '../data/media.js'
import { advisors, leadership, teamGroups } from '../data/team.js'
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
          <h2 id="team-advisors">{t('Куратор и наставники')}</h2>
          <div className="ec-team-advisors">
            {advisors.map(({ id, name, role, description, source, sourceLabel, photo }) => (
              <article key={id} className={photo ? 'ec-team-advisor-with-photo' : undefined}>
                {photo && <ClubPhoto photo={photo} className="ec-team-advisor-photo" />}
                <div className="ec-team-advisor-details">
                  <p className="ec-team-role">{t(role)}</p>
                  <h3 lang="ru">{name}</h3>
                  <p>{t(description)}</p>
                  <a href={source}>{t(sourceLabel)}</a>
                </div>
              </article>
            ))}
          </div>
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
