import { useLanguage } from '../context/LanguageContext.jsx'
import './EasyGoArt.css'

export function EasyGoWordmark({ parts }) {
  return <span className="eg-wordmark">{parts[0]}<span>{parts[1]}</span></span>
}

function Passenger() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5">
      <circle cx="16" cy="9" r="5" />
      <path d="M6 28a10 10 0 0 1 20 0" strokeLinecap="round" />
    </svg>
  )
}

export function EasyGoRoad() {
  return (
    <div className="eg-road" aria-hidden="true">
      <div className="eg-road-track">
        <div className="eg-car">
          <span /><span className="eg-driver">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 10Q12 7 22 10M12 22V12M3 10L12 14L21 10"/>
            </svg>
          </span><span /><span />
        </div>
        <span className="eg-pin"><Passenger /></span>
      </div>
    </div>
  )
}

function RouteMap() {
  const route = 'M54 335C58 258 155 284 152 208S207 161 214 108'
  return (
    <svg className="eg-map" viewBox="0 0 280 390" fill="none" preserveAspectRatio="none">
      <g stroke="currentColor" strokeWidth="9">
        <path d="M-10 56L124 82 290 66M-10 132L95 152 193 153 290 136M-10 235L113 205 290 194M-10 305L290 286M-10 354L290 330" />
        <path d="M36 -10L72 400M114 -10L118 172 136 400M184 -10L205 400M258 -10L236 208 250 400" />
      </g>
      <path className="eg-route" pathLength="1" d={route} strokeWidth="12" strokeLinecap="round" />
      <path className="eg-route-dashes" d={route} stroke="white" strokeWidth="2" strokeDasharray="7 8" />
      <circle cx="54" cy="335" r="11" fill="#a10cfe" stroke="white" strokeWidth="4" />
      <circle cx="152" cy="208" r="20" fill="#a10cfe" opacity=".4" />
      <circle cx="152" cy="208" r="11" fill="white" stroke="#a10cfe" strokeWidth="4" />
      <circle cx="214" cy="108" r="9" fill="#a10cfe" stroke="white" strokeWidth="4" />
    </svg>
  )
}

// An illustration, not an interactive ride request.
export function EasyGoPhone({ project }) {
  const { t } = useLanguage()
  const { hero, wordmark } = project
  return (
    <div className="eg-phone" aria-hidden="true">
      <div className="eg-screen">
        <RouteMap />
        <EasyGoWordmark parts={wordmark} />
        <div className="eg-phone-panel">
          {t(hero.passenger)}
          <span>{t(hero.find)}</span>
        </div>
      </div>
      <div className="eg-notification">
        <Passenger />
        <div>{t(hero.match)}<small>{t(hero.notification)}</small></div>
      </div>
    </div>
  )
}

export function SafetyPhone() {
  const { t } = useLanguage()
  return (
    <div className="eg-safety-art" aria-hidden="true">
      <div className="eg-phone">
        <div className="eg-screen">
          <RouteMap />
          <div className="eg-sharing">
            <span>{t('Поделиться поездкой')}</span>
            <b>SOS</b>
          </div>
        </div>
      </div>
      <div className="eg-document">
        <Passenger />
        <svg viewBox="0 0 54 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M2 4H50M2 14H38M2 24H26" />
        </svg>
        <svg viewBox="0 0 28 28">
          <circle cx="14" cy="14" r="14" fill="white" />
          <path d="M7 14l5 5 9-10" stroke="#9000eb" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" fill="none" />
        </svg>
      </div>
      <div className="eg-rating">
        {[1, 2, 3, 4, 5].map(star => (
          <svg key={star} viewBox="0 0 24 24">
            <path d="m12 2 3 6.4 7 .9-5.2 4.9 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.3l7-.9Z"
              fill="#f1dcff" stroke="#a10cfe" strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
        ))}
      </div>
      <span className="eg-icon eg-shield" />
    </div>
  )
}
