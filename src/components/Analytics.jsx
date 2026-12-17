import { useEffect } from 'react'
import { company } from '../models'

function Analytics() {
  const domain = company.analytics.plausibleDomain

  useEffect(() => {
    if (!domain || document.querySelector('script[data-plausible]')) return

    const script = document.createElement('script')
    script.defer = true
    script.dataset.domain = domain
    script.dataset.plausible = 'true'
    script.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(script)
  }, [domain])

  return null
}

export default Analytics
