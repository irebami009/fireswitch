import { useEffect } from 'react'
import NavBar from '../component/NavBar'
import Footer from '../component/Footer'
import Hero from '../component/Home/Hero'
import MainSection from '../component/Home/MainSection'

const HomePage = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('.tech-shell > section, .tech-shell > footer')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('tech-reveal', 'tech-is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          entry.target.classList.add('tech-is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -9% 0px', threshold: 0.08 },
    )

    elements.forEach((element) => {
      element.classList.add('tech-reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main id="top" className="tech-shell min-h-screen bg-[#070a0d]">
      <span className="tech-orbit tech-orbit--top" aria-hidden="true" />
      <span className="tech-orbit tech-orbit--bottom" aria-hidden="true" />
      <NavBar />
      <Hero />
      <MainSection />
      <Footer />
    </main>
  )
}

export default HomePage
