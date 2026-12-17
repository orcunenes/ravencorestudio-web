import { company, apps } from '../../models'
import { useLanguage } from '../../i18n/LanguageContext'
import { l } from '../../utils/locale'
import Button from '../ui/Button'
import { PlayStoreIcon, ArrowRightIcon } from '../ui/icons'
import './Hero.css'

function Hero() {
  const { lang, t } = useLanguage()
  const statLabels = {
    statApps: t.hero.statApps,
    statInDev: t.hero.statInDev,
    statDownloads: t.hero.statDownloads,
    statFounded: t.hero.statFounded,
  }
  const showcase = apps.slice(0, 3)

  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__mesh hero__mesh--1" />
        <div className="hero__mesh hero__mesh--2" />
      </div>

      <div className="section-inner hero__inner">
        <div className="hero__main">
          <div className="hero__content">
            <div className="hero__badge animate-fade-up">
              <span className="hero__badge-dot" />
              {t.hero.badge}
            </div>

            <h1 className="hero__title animate-fade-up animate-delay-1">
              <span className="hero__title-line">{company.name}</span>
              <span className="hero__title-line hero__title-line--accent">{company.suffix}</span>
            </h1>

            <p className="hero__tagline animate-fade-up animate-delay-2">
              {l(company.tagline, lang)}
            </p>

            <div className="hero__actions animate-fade-up animate-delay-3">
              <Button href="#apps" variant="primary" icon={<ArrowRightIcon />}>
                {t.hero.ctaApps.replace(/\s*→\s*$/, '')}
              </Button>
              <Button href={company.social.playStoreDev} variant="ghost" icon={<PlayStoreIcon />}>
                {t.hero.ctaPlay}
              </Button>
            </div>

            <div className="chip-row hero__focus animate-fade-up animate-delay-4">
              {company.focus.map((tag) => (
                <span key={tag} className="chip">
                  <span className="chip__dot" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="hero__visual animate-fade-up animate-delay-5">
            <div className="hero__orbit-ring" aria-hidden="true" />

            {showcase[0] && (
              <div className="hero__card hero__card--main">
                <div className="hero__card-icon hero__card-icon--lg">
                  {showcase[0].icon ? (
                    <img src={showcase[0].icon} alt="" />
                  ) : (
                    showcase[0].name.charAt(0)
                  )}
                </div>
                <div className="hero__card-info">
                  <span className="hero__card-name">{showcase[0].name}</span>
                  <span className={`status-pill status-pill--${showcase[0].status}`}>
                    {t.status[showcase[0].status]}
                  </span>
                </div>
              </div>
            )}

            {showcase[1] && (
              <div className="hero__card hero__card--float hero__card--float-1">
                <div className="hero__card-icon" style={{ '--card-accent': showcase[1].accent }}>
                  {showcase[1].icon ? (
                    <img src={showcase[1].icon} alt="" />
                  ) : (
                    showcase[1].name.charAt(0)
                  )}
                </div>
                <span className="hero__card-name hero__card-name--sm">{showcase[1].name}</span>
              </div>
            )}

            {showcase[2] && (
              <div className="hero__card hero__card--float hero__card--float-2">
                <div className="hero__card-icon" style={{ '--card-accent': showcase[2].accent }}>
                  {showcase[2].icon ? (
                    <img src={showcase[2].icon} alt="" />
                  ) : (
                    showcase[2].name.charAt(0)
                  )}
                </div>
                <span className="hero__card-name hero__card-name--sm">{showcase[2].name}</span>
              </div>
            )}
          </div>
        </div>

        <div className="stat-strip hero__stats animate-fade-up animate-delay-5">
          {company.stats.map((stat) => (
            <div key={stat.labelKey} className="stat-strip__item">
              <span className="stat-strip__value">{stat.value}</span>
              <span className="stat-strip__label">{statLabels[stat.labelKey]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
