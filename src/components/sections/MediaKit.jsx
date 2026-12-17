import { useState } from 'react'
import { mediaKit } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import { l } from '../../utils/locale'
import SectionLabel from '../ui/SectionLabel'
import './MediaKit.css'

function MediaKit() {
  const { lang, t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const boilerplate = l(mediaKit.boilerplate, lang)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(boilerplate)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
    }
  }

  return (
    <section id="media" className="media-kit">
      <div className="media-kit__inner">
        <SectionLabel number="06">{t.media.label}</SectionLabel>
        <h2 className="media-kit__title">
          {t.media.title}<br />
          <span className="media-kit__title-accent">{t.media.titleAccent}</span>
        </h2>
        <p className="media-kit__subtitle">{t.media.subtitle}</p>

        <div className="media-kit__grid">
          <div className="media-kit__panel">
            <h3 className="media-kit__panel-title">{t.media.colors}</h3>
            <div className="media-kit__colors">
              {mediaKit.colors.map((c) => (
                <div key={c.hex} className="media-kit__color">
                  <span className="media-kit__swatch" style={{ background: c.hex }} />
                  <div>
                    <span className="media-kit__color-name">{c.name}</span>
                    <span className="media-kit__color-hex">{c.hex}</span>
                    <span className="media-kit__color-role">{l(c.role, lang)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="media-kit__panel">
            <h3 className="media-kit__panel-title">{t.media.logo}</h3>
            <div className="media-kit__logo-preview">
              <img src="/favicon.svg" alt="RavenCore Studio" width={64} height={64} />
              <span>RavenCore Studio</span>
            </div>
            <div className="media-kit__downloads">
              <a href="/favicon.svg" download="ravencore-studio-favicon.svg">
                {t.media.downloadFavicon}
              </a>
              <a href="/og-image.svg" download="ravencore-studio-og.svg">
                {t.media.downloadSvg}
              </a>
            </div>
          </div>

          <div className="media-kit__panel media-kit__panel--wide">
            <div className="media-kit__boilerplate-header">
              <h3 className="media-kit__panel-title">{t.media.boilerplate}</h3>
              <button type="button" className="media-kit__copy" onClick={handleCopy}>
                {copied ? t.media.copied : t.media.copy}
              </button>
            </div>
            <p className="media-kit__boilerplate">{boilerplate}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MediaKit
