import { Link } from 'react-router-dom'
import { privacyPolicy } from '../models'
import { useLanguage } from '../i18n/LanguageContext'
import { l } from '../utils/locale'
import Seo from '../components/Seo'
import './Privacy.css'

function Privacy() {
  const { lang, t } = useLanguage()
  const date = new Date(privacyPolicy.updated).toLocaleDateString(
    lang === 'en' ? 'en-US' : 'tr-TR',
    { year: 'numeric', month: 'long', day: 'numeric' },
  )

  return (
    <article className="privacy">
      <Seo
        title={t.privacy.title}
        description={l(privacyPolicy.sections[0].body, lang)}
        path="/privacy"
      />
      <div className="privacy__inner">
        <Link to="/" className="privacy__back">{t.privacy.back}</Link>
        <h1 className="privacy__title">{t.privacy.title}</h1>
        <p className="privacy__updated">{t.privacy.updated}: {date}</p>

        <div className="privacy__sections">
          {privacyPolicy.sections.map((section) => (
            <section key={l(section.title, lang)} className="privacy__section">
              <h2>{l(section.title, lang)}</h2>
              <p>{l(section.body, lang)}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}

export default Privacy
