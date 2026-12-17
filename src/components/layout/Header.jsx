import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import ThemeToggle from '../ui/ThemeToggle'
import { MenuIcon, CloseIcon } from '../ui/icons'
import logo from '../../assets/ravencore-logo.png'
import './Header.css'

const navItems = [
  { key: 'apps', href: '/#apps' },
  { key: 'about', href: '/#about' },
  { key: 'roadmap', href: '/#roadmap' },
  { key: 'updates', href: '/#updates' },
  { key: 'faq', href: '/#faq' },
]

function Header() {
  const { lang, setLang, t } = useLanguage()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    closeMenu()
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}${menuOpen ? ' header--menu-open' : ''}`}>
      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <img src={logo} alt="RavenCore Studio" className="header__logo-img" />
        </Link>

        <nav className="header__nav" aria-label="Main">
          {navItems.map((item) => (
            <a key={item.key} href={item.href} className="header__link">
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <div className="header__lang" role="group" aria-label="Language">
            <button
              type="button"
              className={`header__lang-btn${lang === 'tr' ? ' header__lang-btn--active' : ''}`}
              onClick={() => setLang('tr')}
            >
              {t.lang.tr}
            </button>
            <button
              type="button"
              className={`header__lang-btn${lang === 'en' ? ' header__lang-btn--active' : ''}`}
              onClick={() => setLang('en')}
            >
              {t.lang.en}
            </button>
          </div>

          <ThemeToggle className="header__theme-toggle" />

          <a href="/#contact" className="header__cta">
            {t.nav.contact}
          </a>

          <button
            type="button"
            className="header__burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div className="header__mobile" role="dialog" aria-hidden={!menuOpen}>
        <nav className="header__mobile-nav">
          {navItems.map((item) => (
            <a key={item.key} href={item.href} className="header__mobile-link" onClick={closeMenu}>
              {t.nav[item.key]}
            </a>
          ))}
          <a href="/#contact" className="header__mobile-link header__mobile-link--cta" onClick={closeMenu}>
            {t.nav.contact}
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
