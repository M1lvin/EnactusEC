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
          <dl className="ec-team-leadership">
            {leadership.map(({ role, name }) => (
              <div key={name}>
                <dt>{t(role)}</dt>
                <dd lang="ru">{name}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ec-team-section" aria-labelledby="team-advisors">
          <h2 id="team-advisors">{t('Куратор и наставники')}</h2>
          <div className="ec-team-advisors">
            {advisors.map(({ id, name, role, description, source, sourceLabel }) => (
              <article key={id}>
                <p className="ec-team-role">{t(role)}</p>
                <h3 lang="ru">{name}</h3>
                <p>{t(description)}</p>
                <a href={source}>{t(sourceLabel)}</a>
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
