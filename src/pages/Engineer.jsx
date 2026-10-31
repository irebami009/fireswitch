import { useRef } from 'react'
import NavBar from '../component/NavBar'
import EnHero from '../component/Engeneering/EnHero'
import EnMain from '../component/Engeneering/EnMain'
import Footer from '../component/Footer'
import usePageReveal from '../hooks/usePageReveal'

const Engineer = () => {
  const pageRef = useRef(null)

  usePageReveal(pageRef)

  return (
    <main ref={pageRef} id="top" className="tech-shell min-h-screen bg-[#070a0d]">
      <span className="tech-orbit tech-orbit--top" aria-hidden="true" />
      <span className="tech-orbit tech-orbit--bottom" aria-hidden="true" />
      <NavBar />
      <EnHero />
      <EnMain />
      <Footer />
    </main>
  )
}

export default Engineer
