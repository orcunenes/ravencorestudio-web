import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import Seo from '../components/Seo'
import Button from '../components/ui/Button'
import './NotFound.css'

function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="not-found">
      <Seo title={t.notFound.heading} path="/404" />
      <div className="not-found__inner">
        <span className="not-found__code">{t.notFound.title}</span>
        <h1 className="not-found__heading">{t.notFound.heading}</h1>
        <p className="not-found__text">{t.notFound.text}</p>
        <Button href="/" variant="primary">{t.notFound.home}</Button>
      </div>
    </section>
  )
}

export default NotFound
