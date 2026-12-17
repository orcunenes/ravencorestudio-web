import { roadmap } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import { l } from '../../utils/locale'
import SectionLabel from '../ui/SectionLabel'
import './Roadmap.css'

function Roadmap() {
  const { lang, t } = useLanguage()

  return (
    <section id="roadmap" className="roadmap section">
      <div className="section-inner">
        <div className="section-header">
          <SectionLabel number="03">{t.roadmap.label}</SectionLabel>
          <h2 className="section-title">
            {t.roadmap.title}<br />
            <span className="section-title-accent">{t.roadmap.titleAccent}</span>
          </h2>
          <p className="section-subtitle">{t.roadmap.subtitle}</p>
        </div>

        <div className="roadmap__timeline">
          {roadmap.map((item, i) => (
            <div key={item.id} className="roadmap__step" style={{ '--item-accent': item.accent }}>
              <div className="roadmap__step-head">
                <span className="step-marker">{String(i + 1).padStart(2, '0')}</span>
                <span className="roadmap__step-line" aria-hidden="true" />
              </div>

              <article className="roadmap__card surface-card">
                <div className="roadmap__card-top">
                  <span className={`status-pill status-pill--${item.status}`}>
                    {t.status[item.status]}
                  </span>
                  <span className="roadmap__eta">{l(item.eta, lang)}</span>
                </div>
                <h3 className="roadmap__name">{l(item.name, lang)}</h3>
                {item.category && (
                  <span className="roadmap__category">{l(item.category, lang)}</span>
                )}
                <p className="roadmap__desc">{l(item.description, lang)}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Roadmap
