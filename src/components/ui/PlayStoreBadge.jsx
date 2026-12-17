import './PlayStoreBadge.css'

const BADGE_URL = 'https://play.google.com/intl/tr_tr/badges/static/images/badges/tr_badge_web_generic.png'
const BADGE_URL_EN = 'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png'

function PlayStoreBadge({ href, lang = 'tr' }) {
  const src = lang === 'en' ? BADGE_URL_EN : BADGE_URL

  return (
    <a
      href={href}
      className="play-badge"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get it on Google Play"
    >
      <img src={src} alt="Get it on Google Play" width={155} height={60} loading="lazy" />
    </a>
  )
}

export default PlayStoreBadge
