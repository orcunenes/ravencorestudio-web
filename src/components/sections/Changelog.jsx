import { changelog } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import { l } from '../../utils/locale'
import SectionLabel from '../ui/SectionLabel'
import './Changelog.css'

function Changelog() {
  const { lang, t } = useLanguage()

  return (
    <section id="updates" className="changelog section section--muted">
      <div className="section-inner">
        <div className="section-header">
          <SectionLabel number="04">{t.changelog.label}</SectionLabel>
          <h2 className="section-title">
            {t.changelog.title}<br />
            <span className="section-title-accent">{t.changelog.titleAccent}</span>
          </h2>
          <p className="section-subtitle">{t.changelog.subtitle}</p>
        </div>

        <div className="changelog__list">
          {changelog.map((entry) => (
            <div key={entry.id} className="changelog__row">
              <div className="changelog__rail" aria-hidden="true">
                <span className="changelog__dot" />
                <span className="changelog__line" />
              </div>

              <article className="changelog__entry surface-card">
                <div className="changelog__meta">
                  <span className="changelog__app">{entry.app}</span>
                  <span className="changelog__version">{entry.version}</span>
                  <time className="changelog__date" dateTime={entry.date}>
                    {new Date(entry.date).toLocaleDateString(lang === 'en' ? 'en-US' : 'tr-TR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                </div>
                <ul className="changelog__items">
                  {l(entry.items, lang).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Changelog
