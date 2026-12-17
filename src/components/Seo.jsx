import { useEffect } from 'react'
import { company, apps } from '../models'
import { useLanguage } from '../i18n/LanguageContext'

function setMeta(name, content, attr = 'name') {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function Seo({ title, description, path = '/' }) {
  const { lang } = useLanguage()
  const siteUrl = company.siteUrl
  const fullUrl = `${siteUrl}${path === '/' ? '' : path}`
  const defaultTitle = lang === 'en' ? company.seo.titleEn : company.seo.title
  const defaultDesc = lang === 'en' ? company.seo.descriptionEn : company.seo.description
  const pageTitle = title ? `${title} · ${company.name} ${company.suffix}` : defaultTitle
  const pageDesc = description || defaultDesc
  const keywords = lang === 'en' ? company.seo.keywordsEn : company.seo.keywords
  const ogImage = `${siteUrl}${company.seo.ogImage}`

  useEffect(() => {
    document.title = pageTitle
    setMeta('description', pageDesc)
    setMeta('keywords', keywords)
    setMeta('author', `${company.name} ${company.suffix}`)
    setMeta('robots', 'index, follow')
    setMeta('og:site_name', `${company.name} ${company.suffix}`, 'property')
    setMeta('og:title', pageTitle, 'property')
    setMeta('og:description', pageDesc, 'property')
    setMeta('og:url', fullUrl, 'property')
    setMeta('og:image', ogImage, 'property')
    setMeta('og:type', 'website', 'property')
    setMeta('og:locale', lang === 'en' ? 'en_US' : 'tr_TR', 'property')
    setMeta('og:locale:alternate', lang === 'en' ? 'tr_TR' : 'en_US', 'property')
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', pageTitle)
    setMeta('twitter:description', pageDesc)
    setMeta('twitter:image', ogImage)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = fullUrl

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: `${company.name} ${company.suffix}`,
          url: siteUrl,
          logo: `${siteUrl}/favicon.svg`,
          email: company.email,
          foundingDate: company.founded,
          founder: { '@type': 'Person', name: company.developer },
          sameAs: [company.social.playStoreDev],
        },
        {
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          url: siteUrl,
          name: `${company.name} ${company.suffix}`,
          inLanguage: ['tr', 'en'],
          publisher: { '@id': `${siteUrl}/#organization` },
        },
        ...apps
          .filter((app) => app.status === 'live' && app.playStoreUrl)
          .map((app) => ({
            '@type': 'MobileApplication',
            name: app.name,
            operatingSystem: 'Android',
            applicationCategory:
              app.category.en === 'Education' ? 'EducationalApplication' : 'GameApplication',
            description: app.description[lang] || app.description.en,
            image: app.icon ? `${siteUrl}${app.icon}` : undefined,
            installUrl: app.playStoreUrl,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            author: { '@id': `${siteUrl}/#organization` },
          })),
      ],
    }

    let ldScript = document.querySelector('script[data-seo-jsonld]')
    if (!ldScript) {
      ldScript = document.createElement('script')
      ldScript.type = 'application/ld+json'
      ldScript.setAttribute('data-seo-jsonld', 'true')
      document.head.appendChild(ldScript)
    }
    ldScript.textContent = JSON.stringify(structuredData)
  }, [pageTitle, pageDesc, keywords, fullUrl, ogImage, lang, siteUrl])

  return null
}

export default Seo
