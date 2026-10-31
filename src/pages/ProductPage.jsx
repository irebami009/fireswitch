import { useRef } from 'react'
import Footer from '../component/Footer'
import NavBar from '../component/NavBar'
import ProMain from '../component/Products/ProMain'
import usePageReveal from '../hooks/usePageReveal'

const ProductPage = () => {
  const pageRef = useRef(null)

  usePageReveal(pageRef)

  return (
    <main ref={pageRef} id="top" className="tech-shell min-h-screen bg-[#070a0d]">
      <span className="tech-orbit tech-orbit--top" aria-hidden="true" />
      <span className="tech-orbit tech-orbit--bottom" aria-hidden="true" />
      <NavBar />
      <ProMain />
      <Footer />
    </main>
  )
}

export default ProductPage
