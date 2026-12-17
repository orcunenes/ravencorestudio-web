import { company } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import { l } from '../../utils/locale'
import SectionLabel from '../ui/SectionLabel'
import { TargetIcon, ShieldIcon, SparkIcon } from '../ui/icons'
import './Philosophy.css'

const ICONS = [TargetIcon, ShieldIcon, SparkIcon]

function Philosophy() {
  const { lang, t } = useLanguage()

  return (
    <section id="about" className="philosophy section section--muted">
      <div className="section-inner philosophy__inner">
        <div className="philosophy__left">
          <SectionLabel number="02">{t.about.label}</SectionLabel>
          <h2 className="section-title">
            {t.about.title}<br />
            <span className="section-title-accent">{t.about.titleAccent}</span>
          </h2>
          <p className="philosophy__desc">{l(company.description, lang)}</p>

          <div className="chip-row philosophy__tags">
            {company.focus.map((tag) => (
              <span key={tag} className="chip">
                <span className="chip__dot" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="philosophy__cards">
          {t.about.principles.map((p, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <article key={p.title} className="philosophy__card surface-card">
                <span className="icon-badge">
                  <Icon />
                </span>
                <h3 className="philosophy__card-title">{p.title}</h3>
                <p className="philosophy__card-text">{p.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Philosophy
