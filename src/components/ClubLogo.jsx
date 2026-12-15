import darkLogo from '../media/logo-centered-dark.webp'
import './ClubLogo.css'

export default function ClubLogo({ alt, dark = false }) {
  if (dark) return <img src={darkLogo} width="576" height="324" loading="lazy" alt={alt} />
  return <span className="ec-club-logo" role="img" aria-label={alt} />
}
