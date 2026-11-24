import PageHero from '../components/PageHero.jsx'
import RevealSection from '../components/RevealSection.jsx'
import ActionLink from '../components/ActionLink.jsx'
import TodoNotice from '../components/TodoNotice.jsx'
import ClubPhoto from '../components/ClubPhoto.jsx'
import { media } from '../data/media.js'
import { site } from '../data/site.js'
import './AboutPage.css'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function AboutPage() {
  const { t } = useLanguage()
  return <main><PageHero title="О нас" intro={site.affiliation} />
    <div className="ec-page ec-about-page">
      <RevealSection aria-labelledby="about-club"><div className="ec-about-intro"><div><h2 id="about-club">{t('Идеи превращаются в действия')}</h2><p className="ec-intro">{t(site.aboutText)}</p><div className="ec-actions"><ActionLink to="/team">{t('Наша команда')}</ActionLink></div></div><ClubPhoto photo={media.team} className="ec-photo" /></div></RevealSection>
      <RevealSection aria-labelledby="about-enactus"><div className="ec-about-section"><h2 id="about-enactus">{t('Что такое Enactus')}</h2><div>{site.enactusExplanation ? <p>{t(site.enactusExplanation)}</p> : <TodoNotice>{t('TODO: согласовать объяснение движения Enactus.')}</TodoNotice>}</div></div></RevealSection>
      <RevealSection aria-labelledby="about-mission"><div className="ec-about-section"><h2 id="about-mission">{t('Наша миссия')}</h2><div>{site.mission ? <p>{t(site.mission)}</p> : <TodoNotice>{t('TODO: миссия клуба в одном предложении от команды.')}</TodoNotice>}</div></div></RevealSection>
      <RevealSection aria-labelledby="about-work"><div className="ec-about-section"><h2 id="about-work">{t('Как мы работаем')}</h2><div>{site.howWeWork ? <p>{t(site.howWeWork)}</p> : <TodoNotice>{t('TODO: как клуб работает (встречи, форматы участия).')}</TodoNotice>}<div className="ec-actions"><ActionLink to="/projects">{t('Наши проекты')}</ActionLink><ActionLink to="/join">{t('Присоединиться')}</ActionLink></div></div></div></RevealSection>
    </div>
  </main>
}
