import Footer from '../component/Footer'
import NavBar from '../component/NavBar'
import PartHero from '../component/Partnership/PartHero'
import PartMain from '../component/Partnership/PartMain'

const PartnerShip = () => {
  return (
    <main id="top" className="tech-shell min-h-screen bg-[#070a0d]">
      <NavBar />
      <PartHero />
      <PartMain />
      <Footer />
    </main>
  )
}

export default PartnerShip
