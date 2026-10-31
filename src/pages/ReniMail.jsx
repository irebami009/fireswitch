import Footer from '../component/Footer'
import NavBar from '../component/NavBar'
import ReniHero from '../component/Renimail/ReniHero'
import ReniMain from '../component/Renimail/ReniMain'

const ReniMail = () => {
  return (
    <main id="top" className="tech-shell min-h-screen bg-[#070a0d]">
      <NavBar />
      <ReniHero />
      <ReniMain />
      <Footer />
    </main>
  )
}

export default ReniMail
