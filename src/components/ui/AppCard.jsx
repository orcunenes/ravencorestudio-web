import { useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import { l } from '../../utils/locale'
import PlayStoreBadge from './PlayStoreBadge'
import Lightbox from './Lightbox'
import './AppCard.css'

function AppCard({ app, size = 'default' }) {
  const { lang, t } = useLanguage()
  const isLarge = size === 'large'
  const [lightboxIndex, setLightboxIndex] = useState(null)

  return (
    <article
      className={`app-card app-card--${size} app-card--${app.status}`}
      style={{ '--app-accent': app.accent }}
    >
      <div className="app-card__glow" />

      <div className="app-card__content">
        <div className="app-card__header">
          <div className="app-card__icon">
            {app.icon ? (
              <img src={app.icon} alt="" width={52} height={52} loading="lazy" />
            ) : (
              app.name.charAt(0)
            )}
          </div>
          <span className={`status-pill status-pill--${app.status}`}>
            {t.status[app.status]}
          </span>
        </div>

        <h3 className="app-card__name">{app.name}</h3>
        <p className="app-card__tagline">{l(app.tagline, lang)}</p>

        {isLarge && (
          <p className="app-card__description">{l(app.description, lang)}</p>
        )}

        {app.features && (
          <ul className="app-card__features">
            {l(app.features, lang).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        {app.playStore && isLarge && (
          <div className="app-card__stats">
            <span>{app.playStore.downloads} {t.apps.downloads}</span>
            {app.playStore.rating && <span>★ {app.playStore.rating}</span>}
            {app.playStore.reviewCount && (
              <span>{app.playStore.reviewCount} {t.apps.reviews}</span>
            )}
            {app.playStore.lastUpdated && (
              <span>{t.apps.updated}: {app.playStore.lastUpdated}</span>
            )}
          </div>
        )}
      </div>

      {app.screenshots?.length > 0 && (
        <div className="app-card__gallery">
          {app.screenshots.map((src, i) => (
            <button
              key={src}
              type="button"
              className="app-card__screenshot-button"
              aria-label={`${app.name} screenshot ${i + 1}`}
              onClick={() => setLightboxIndex(i)}
            >
              <img
                src={src}
                alt={`${app.name} screenshot`}
                className="app-card__screenshot"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          images={app.screenshots}
          index={lightboxIndex}
          alt={`${app.name} screenshot`}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}

      <div className="app-card__footer">
        <span className="app-card__category">{l(app.category, lang)}</span>
        {app.status === 'live' ? (
          <PlayStoreBadge href={app.playStoreUrl} lang={lang} />
        ) : (
          <span className="app-card__coming-soon">{t.apps.comingSoon}</span>
        )}
      </div>
    </article>
  )
}

export default AppCard
