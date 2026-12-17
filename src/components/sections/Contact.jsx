import { company } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import SectionLabel from '../ui/SectionLabel'
import Button from '../ui/Button'
import { MailIcon, PlayStoreIcon, MapPinIcon, CalendarIcon } from '../ui/icons'
import './Contact.css'

function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="contact section">
      <div className="section-inner">
        <div className="contact__card">
          <div className="contact__glow" aria-hidden="true" />

          <div className="contact__left">
            <SectionLabel number="06">{t.contact.label}</SectionLabel>
            <h2 className="section-title contact__title">
              {t.contact.title}<br />
              <span className="section-title-accent">{t.contact.titleAccent}</span>
            </h2>
            <p className="contact__text">{t.contact.text}</p>

            <div className="contact__meta">
              <span className="contact__meta-item">
                <MapPinIcon />
                {company.location}
              </span>
              <span className="contact__meta-item">
                <CalendarIcon />
                EST. {company.founded}
              </span>
            </div>
          </div>

          <div className="contact__right">
            <Button href={`mailto:${company.email}`} variant="primary" icon={<MailIcon />} className="contact__btn">
              {company.email}
            </Button>
            <Button href={company.social.playStoreDev} variant="ghost" icon={<PlayStoreIcon />} className="contact__btn">
              Google Play
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
