import { apps } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import SectionLabel from '../ui/SectionLabel'
import AppCard from '../ui/AppCard'
import './AppsShowcase.css'

function AppsShowcase() {
  const { t } = useLanguage()
  const isSingle = apps.length === 1

  return (
    <section id="apps" className="apps section">
      <div className="section-inner">
        <div className="section-header">
          <SectionLabel number="01">{t.apps.label}</SectionLabel>
          <h2 className="section-title">
            {t.apps.title}<br />
            <span className="section-title-accent">{t.apps.titleAccent}</span>
          </h2>
          <p className="section-subtitle">{t.apps.subtitle}</p>
        </div>

        <div className={`apps__bento${isSingle ? ' apps__bento--featured' : ''}`}>
          {apps.map((app, i) => (
            <AppCard
              key={app.id}
              app={app}
              size={isSingle || i === 0 ? 'large' : 'default'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default AppsShowcase
