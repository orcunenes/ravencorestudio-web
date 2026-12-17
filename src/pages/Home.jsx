import Hero from '../components/sections/Hero'
import AppsShowcase from '../components/sections/AppsShowcase'
import Philosophy from '../components/sections/Philosophy'
import Roadmap from '../components/sections/Roadmap'
import Changelog from '../components/sections/Changelog'
import Faq from '../components/sections/Faq'
import Contact from '../components/sections/Contact'
import Seo from '../components/Seo'

function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <AppsShowcase />
      <Philosophy />
      <Roadmap />
      <Changelog />
      <Faq />
      <Contact />
    </>
  )
}

export default Home
