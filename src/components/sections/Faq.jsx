import { useState } from 'react'
import { faq } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import { l } from '../../utils/locale'
import SectionLabel from '../ui/SectionLabel'
import { ChevronDownIcon } from '../ui/icons'
import './Faq.css'

function Faq() {
  const { lang, t } = useLanguage()
  const [openId, setOpenId] = useState(faq[0]?.id ?? null)

  return (
    <section id="faq" className="faq section">
      <div className="section-inner faq__inner">
        <div className="section-header faq__header">
          <SectionLabel number="05">{t.faq.label}</SectionLabel>
          <h2 className="section-title">
            {t.faq.title}<br />
            <span className="section-title-accent">{t.faq.titleAccent}</span>
          </h2>
        </div>

        <div className="faq__list">
          {faq.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id} className={`faq__item surface-card${isOpen ? ' faq__item--open' : ''}`}>
                <button
                  type="button"
                  className="faq__question"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                >
                  {l(item.q, lang)}
                  <span className="faq__icon" aria-hidden="true">
                    <ChevronDownIcon />
                  </span>
                </button>
                <div className="faq__answer-wrap">
                  <div className="faq__answer">
                    <p>{l(item.a, lang)}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Faq
