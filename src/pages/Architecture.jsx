import { useRef } from 'react'
import NavBar from '../component/NavBar'
import ArcMain from '../component/Architecture/ArcMain'
import Footer from '../component/Footer'
import usePageReveal from '../hooks/usePageReveal'

const Architecture = () => {
  const pageRef = useRef(null)

  usePageReveal(pageRef)

  return (
    <main ref={pageRef} id="top" className="tech-shell min-h-screen bg-[#070a0d]">
      <span className="tech-orbit tech-orbit--top" aria-hidden="true" />
      <span className="tech-orbit tech-orbit--bottom" aria-hidden="true" />
      <NavBar />
      <ArcMain />
      <Footer />
    </main>
  )
}

export default Architecture
