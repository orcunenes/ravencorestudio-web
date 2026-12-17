import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import Seo from '../components/Seo'
import './Privacy.css'
import './DeleteAccount.css'

function DeleteAccount() {
  const { t } = useLanguage()
  const d = t.deleteAccount

  return (
    <article className="privacy">
      <Seo
        title={d.title}
        description={d.intro}
        path="/delete-account"
      />
      <div className="privacy__inner">
        <Link to="/" className="privacy__back">{t.privacy.back}</Link>
        <h1 className="privacy__title">{d.title}</h1>

        <p className="delete__intro">{d.intro}</p>

        <section className="privacy__section">
          <h2>{d.inAppTitle}</h2>
          <ol className="delete__steps">
            {d.inAppSteps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="privacy__section">
          <h2>{d.emailTitle}</h2>
          <p>{d.emailText}</p>
          <a className="delete__email" href="mailto:ravencoredev@gmail.com">
            ravencoredev@gmail.com
          </a>
        </section>

        <section className="privacy__section">
          <h2>{d.dataTitle}</h2>
          <ul className="delete__list">
            {d.dataItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="privacy__section">
          <h2>{d.retentionTitle}</h2>
          <p>{d.retentionText}</p>
        </section>
      </div>
    </article>
  )
}

export default DeleteAccount
