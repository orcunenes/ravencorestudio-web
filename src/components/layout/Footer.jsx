import { Link } from 'react-router-dom'
import { company } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import logo from '../../assets/ravencore-logo.png'
import './Footer.css'

function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  const linkGroups = [
    {
      title: t.nav.apps,
      links: [
        { label: t.nav.apps, href: '/#apps' },
        { label: t.nav.about, href: '/#about' },
        { label: t.nav.roadmap, href: '/#roadmap' },
      ],
    },
    {
      title: t.nav.contact,
      links: [
        { label: t.nav.faq, href: '/#faq' },
        { label: t.nav.contact, href: '/#contact' },
        { label: t.nav.privacy, href: '/privacy', internal: true },
      ],
    },
  ]

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img src={logo} alt={`${company.name} ${company.suffix}`} className="footer__logo-img" />
          <p className="footer__tagline">{t.footer.tagline}</p>
          <a href={company.social.playStore} className="footer__store-link">
            Word Quiz · Google Play
          </a>
        </div>

        <div className="footer__groups">
          {linkGroups.map((group) => (
            <div key={group.title} className="footer__group">
              <span className="footer__group-title">{group.title}</span>
              <div className="footer__group-links">
                {group.links.map((link) =>
                  link.internal ? (
                    <Link key={link.label} to={link.href}>{link.label}</Link>
                  ) : (
                    <a key={link.label} href={link.href}>{link.label}</a>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copy">
          © {year} {company.name} {company.suffix} · {company.location}
        </p>
      </div>
    </footer>
  )
}

export default Footer
