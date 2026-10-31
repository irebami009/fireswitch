import heroGraphic from '../../assets/images/Vector.png'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

const systems = [
  { label: 'AI', icon: '✧' },
  { label: 'DATA', icon: '◉' },
  { label: 'API', icon: '↗' },
  { label: 'COMPUTE', icon: '▦', active: true },
  { label: 'INFRASTRUCTURE', icon: '▱' },
  { label: 'WORKERS', icon: '⌘' },
]

const vectorNodes = [
  [15, 16, 0.1, -8, 5], [31, 8, 1.4, 5, -7], [50, 13, 0.5, -5, 5], [70, 9, 2.2, 7, 4], [85, 21, 1.1, -6, -5],
  [8, 37, 2.5, 6, -4], [24, 32, 0.8, -5, 6], [40, 42, 1.8, 6, 4], [58, 29, 0.3, -7, -3], [76, 40, 2.9, 5, 6], [93, 34, 1.5, -6, 4],
  [13, 56, 1.9, -6, -5], [29, 51, 0.6, 6, 4], [46, 61, 2.7, -4, 7], [63, 50, 1.2, 7, -4], [81, 59, 2.1, -5, 5], [95, 51, 0.2, 5, -6],
  [7, 74, 1.7, 5, 6], [22, 69, 2.4, -7, -3], [39, 78, 0.9, 6, -5], [55, 69, 2.8, -5, 6], [72, 78, 0.4, 7, 3], [87, 70, 1.3, -6, -6],
  [18, 91, 2, -5, 4], [35, 86, 0.7, 6, -5], [50, 94, 2.6, -6, 3], [67, 87, 1.6, 5, 5], [83, 93, 0, -7, -4],
]

const Hero = () => {
  const [activeSystemIndex, setActiveSystemIndex] = useState(
    systems.findIndex((system) => system.active),
  )

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (reducedMotion.matches) return undefined

    const interval = window.setInterval(() => {
      setActiveSystemIndex((currentIndex) => (currentIndex + 1) % systems.length)
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="w-full px-5 py-14 sm:px-10 lg:px-24 lg:py-24">
      <div className="relative">
        <div className="max-w-[600px]">
          <p className="mb-3 font-mono text-[8px] font-medium uppercase tracking-[0.16em] text-[#60c9ed]">
            AI-native systems engineering
          </p>
          <h1 className="max-w-[600px] text-[38px] font-normal leading-[0.98] tracking-[-0.045em] text-[#f0f3f4] sm:text-[42px] lg:text-[40px]">
            Intelligence built into the systems that power modern business.
          </h1>
          <p className="mt-3 max-w-[535px] text-[13px] leading-[1.6] text-[#8b959e] sm:text-[14px]">
            FireSwitch engineers high-performance infrastructure, intelligent platforms, and scalable technology ventures designed to operate at scale.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-1 rounded-[4px] bg-[#f1f3f4] px-3 py-[9px] text-[8px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Products <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/partnership"
              className="inline-flex items-center gap-1 rounded-[4px] border border-[#263039] px-3 py-[9px] text-[8px] font-semibold text-[#d9dfe2] transition-colors hover:border-[#53636e] hover:bg-[#10161a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Build With FireSwitch <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="hero-vector-stage pointer-events-none absolute right-3 top-[28px] hidden h-[200px] w-[200px] lg:block">
          <img
            src={heroGraphic}
            alt="FireSwitch systems intelligence"
            className="hero-system-image"
          />
          {vectorNodes.map(([left, top, delay, driftX, driftY], index) => (
            <span
              key={`${left}-${top}`}
              className="hero-system-node"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                '--delay': `${delay}s`,
                '--drift-x': `${driftX}px`,
                '--drift-y': `${driftY}px`,
                '--node-size': index % 5 === 0 ? '5px' : '3px',
              }}
            />
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-[7px] border border-[#1e292f] bg-[#0c1115] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.12)]">
        <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.08em]">
          <p className="flex items-center gap-2 text-[#78ddb9]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#75e5b9] shadow-[0_0_8px_#75e5b9]" />
            System nominal
          </p>
          <p className="text-[#69757c]">Trace / 08FA-A1</p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {systems.map((system, index) => (
            <div
              key={system.label}
              className={`system-status-card flex h-12 items-center justify-center gap-1.5 rounded-[5px] border font-mono text-[7px] tracking-[0.08em] ${
                activeSystemIndex === index
                  ? 'system-status-card--active border-[#41bce8] bg-[#0c2029] text-[#69d2f2] shadow-[0_0_18px_rgba(47,187,235,0.16)]'
                  : 'border-[#202a31] bg-[#10161a] text-[#8a969d]'
              }`}
            >
              <span className="text-[14px] leading-none" aria-hidden="true">{system.icon}</span>
              {system.label}
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-3" aria-hidden="true">
          <span className="h-px w-px bg-[#44545d]" />
          <span className="h-px w-px bg-[#44545d]" />
          <span className="h-px w-px bg-[#4fbde4] shadow-[0_0_4px_#4fbde4]" />
        </div>
      </div>
    </section>
  )
}

export default Hero
