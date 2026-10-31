import { useEffect } from 'react'

const usePageReveal = (containerRef) => {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const elements = [...container.children].filter((element) => (
      element.tagName === 'SECTION' || element.tagName === 'FOOTER'
    ))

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
  }, [containerRef])
}

export default usePageReveal
