import { developer } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import { l } from '../../utils/locale'
import SectionLabel from '../ui/SectionLabel'
import './Developer.css'

function Developer() {
  const { lang, t } = useLanguage()

  return (
    <section id="developer" className="developer">
      <div className="developer__inner">
        <SectionLabel number="07">{t.developer.label}</SectionLabel>
        <h2 className="developer__title">
          {t.developer.title}<br />
          <span className="developer__title-accent">{t.developer.titleAccent}</span>
        </h2>

        <div className="developer__card">
          <div className="developer__avatar" aria-hidden="true">
            {developer.name.charAt(0)}
          </div>
          <div className="developer__content">
            <h3 className="developer__name">{developer.name}</h3>
            <p className="developer__role">{l(developer.role, lang)}</p>
            <p className="developer__location">{developer.location}</p>
            <p className="developer__bio">{l(developer.summary, lang)}</p>
            <div className="developer__tags">
              {developer.skills.map((tag) => (
                <span key={tag} className="developer__tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="developer__grid">
          <div className="developer__panel">
            <h4 className="developer__panel-title">{t.developer.experience}</h4>
            <ul className="developer__timeline">
              {developer.experience.map((job) => (
                <li key={job.id} className="developer__timeline-item">
                  <div className="developer__timeline-head">
                    <span className="developer__timeline-company">{l(job.company, lang)}</span>
                    <span className="developer__timeline-period">{l(job.period, lang)}</span>
                  </div>
                  <span className="developer__timeline-role">{l(job.title, lang)}</span>
                  <p className="developer__timeline-desc">{l(job.description, lang)}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="developer__side">
            <div className="developer__panel">
              <h4 className="developer__panel-title">{t.developer.education}</h4>
              <ul className="developer__edu-list">
                {developer.education.map((edu) => (
                  <li key={edu.school} className="developer__edu-item">
                    <span className="developer__edu-school">{edu.school}</span>
                    <span className="developer__edu-degree">{l(edu.degree, lang)}</span>
                    <span className="developer__edu-period">{edu.period}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="developer__panel">
              <h4 className="developer__panel-title">{t.developer.languages}</h4>
              <ul className="developer__lang-list">
                {developer.languages.map((item) => (
                  <li key={item.name} className="developer__lang-item">
                    <span>{item.name}</span>
                    <span>{l(item.level, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Developer
