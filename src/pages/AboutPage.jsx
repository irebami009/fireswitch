import { useRef } from 'react'
import NavBar from '../component/NavBar'
import AboutHero from '../component/About/AboutHero'
import AboutMain from '../component/About/AboutMain'
import Footer from '../component/Footer'
import usePageReveal from '../hooks/usePageReveal'

const AboutPage = () => {
  const pageRef = useRef(null)

  usePageReveal(pageRef)

  return (
    <main ref={pageRef} id="top" className="tech-shell min-h-screen bg-[#070a0d]">
      <span className="tech-orbit tech-orbit--top" aria-hidden="true" />
      <span className="tech-orbit tech-orbit--bottom" aria-hidden="true" />
      <NavBar />
      <AboutHero />
      <AboutMain />
      <Footer />
    </main>
  )
}

export default AboutPage