import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { products } from '../../data/products'

const capabilities = [
  { value: '99.99%', label: 'System uptime' },
  { value: '<1ms', label: 'Routing latency' },
  { value: 'MULTI-REGION', label: 'Africa · UK · Global' },
  { value: 'HIGH CONCURRENCY', label: 'Built for demanding workloads' },
]

const engines = [
  {
    title: 'Systems Engineering',
    points: [
      'High-concurrency platforms',
      'AI-native workflows',
      'Programmable settlement rails',
      'High-availability infrastructure',
    ],
    action: 'Explore Engineering',
    to: '/engineering',
  },
  {
    title: 'Venture Building',
    points: [
      'Technical validation',
      'Product architecture',
      'Infrastructure foundations',
      'Scale-ready operations',
    ],
    action: 'Explore Venture Building',
    to: '/#ventures',
  },
]

const WorkflowIcon = ({ name }) => {
  const svgProps = {
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7,
    strokeLinecap: 'round', strokeLinejoin: 'round', className: 'h-[17px] w-[17px]',
    'aria-hidden': true,
  }

  const icons = {
    message: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    routing: <><path d="M6 17h3a4 4 0 0 0 4-4V8a3 3 0 0 1 3-3h2" /><path d="m16 3 2 2-2 2M6 17l2-2m-2 2 2 2" /></>,
    reputation: <><path d="M6 7h12M6 11h8M6 15h10" /><path d="M4 7h.01M4 11h.01M4 15h.01" /></>,
    delivery: <><path d="M5 5h14v14H5z" /><path d="M8 5v5h8V5M9 16h6" /></>,
    party: <><circle cx="12" cy="8" r="3" /><path d="M6.5 19a5.5 5.5 0 0 1 11 0" /></>,
    escrow: <><circle cx="6" cy="12" r="2" /><circle cx="18" cy="7" r="2" /><circle cx="18" cy="17" r="2" /><path d="m8 11 8-3M8 13l8 3" /></>,
    verification: <><path d="M12 3 19 6v5c0 4.2-2.8 7.2-7 9-4.2-1.8-7-4.8-7-9V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
    transition: <><circle cx="12" cy="12" r="8" /><path d="m13 7-4 5h3l-1 5 4-6h-3l1-4Z" /></>,
    traffic: <><path d="M4 12h3l2-5 3 10 2-5h6" /></>,
    packets: <><path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z" /></>,
    telemetry: <><path d="M7 5h12M7 10h12M7 15h12" /><path d="M4 5h.01M4 10h.01M4 15h.01" /></>,
    anomaly: <><circle cx="10" cy="10" r="5" /><path d="m14 14 5 5M10 7v3l2 2" /></>,
    candidate: <><circle cx="10" cy="8" r="2.5" /><path d="M5.5 18a4.5 4.5 0 0 1 9 0M17 7h3M17 11h3M17 15h3" /></>,
    matching: <><path d="M4 9h6l2 3 2-3h6M4 15h6l2-3 2 3h6" /><circle cx="4" cy="9" r="1" /><circle cx="20" cy="9" r="1" /><circle cx="4" cy="15" r="1" /><circle cx="20" cy="15" r="1" /></>,
    screening: <><circle cx="10" cy="9" r="3" /><path d="M5 18a5 5 0 0 1 8.3-3.7M16 16l4 4m-5-4a3 3 0 1 0 6 0 3 3 0 0 0-6 0" /></>,
    decision: <><path d="m12 3 7 4v5l-7 9-7-9V7l7-4Z" /><path d="m9 12 2 2 4-4" /></>,
    data: <><path d="M5 5h14v4H5zM5 10h14v4H5zM5 15h14v4H5z" /><path d="M8 7h.01M8 12h.01M8 17h.01" /></>,
    validation: <><rect x="4" y="5" width="16" height="14" rx="2" /><path d="m8 12 2.5 2.5L16 9" /></>,
    compliance: <><circle cx="12" cy="8" r="3" /><path d="M6 19h12M8 17a4 4 0 0 1 8 0" /></>,
    operational: <><path d="M5 7h5v5H5zM14 12h5v5h-5z" /><path d="m10 10 4 4M13 8l2 2 2-2" /></>,
  }

  return <svg {...svgProps}>{icons[name]}</svg>
}

const engineeringCapabilities = [
  'High-Concurrency Backend Architecture',
  'Embedded Intelligence & Agentic Workflows',
  'Fintech & Programmable Settlement Rails',
  'Server Hardening & High-Availability Infrastructure',
]

const engagementOptions = [
  {
    title: 'Architecture Squads',
    description: 'For modernization, high-performance systems, AI integration, and infrastructure reliability.',
    action: 'Engage an architecture squad',
    to: '/partnership',
  },
  {
    title: 'Venture Co-Building',
    description: 'For technically ambitious products that need architecture, product systems, and operating foundations.',
    action: 'Build a venture with us',
    to: '/partnership',
  },
]

const standardStages = [
  'Request',
  'API layer',
  'Async workers',
  'AI / vector pipeline',
  'Structured output',
  'Database / system',
  'Response',
]

const standardPrinciples = [
  'Deterministic AI',
  'Decoupled Asynchronous Compute',
  'Data Sovereignty & Tenancy',
  'Compute Efficiency',
]

const ventureStages = ['Idea', 'Architecture', 'Product', 'Infrastructure', 'Scale']

const corridors = ['Africa', 'Secure route', 'UK', 'Global corridors']

const MainSection = () => {
  const [activeProductModules, setActiveProductModules] = useState(() =>
    products.map((product) => product.active),
  )
  const productCarouselRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (reducedMotion.matches) return undefined

    const interval = window.setInterval(() => {
      setActiveProductModules((currentModules) =>
        currentModules.map((activeModule, productIndex) =>
          (activeModule + 1) % products[productIndex].modules.length,
        ),
      )
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const carousel = productCarouselRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!carousel || reducedMotion.matches) return undefined

    let interval
    let isVisible = false
    let isPaused = false

    const advanceCarousel = () => {
      const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth
      const card = carousel.querySelector('article')
      const step = card ? card.getBoundingClientRect().width + 20 : carousel.clientWidth * 0.85

      if (carousel.scrollLeft >= maxScrollLeft - 8) {
        carousel.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        carousel.scrollBy({ left: step, behavior: 'smooth' })
      }
    }

    const start = () => {
      if (!isVisible || isPaused || interval) return
      interval = window.setInterval(advanceCarousel, 2800)
    }

    const stop = () => {
      window.clearInterval(interval)
      interval = undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      if (isVisible) start()
      else stop()
    }, { threshold: 0.3 })

    const pause = () => {
      isPaused = true
      stop()
    }

    const resume = () => {
      isPaused = false
      start()
    }

    observer.observe(carousel)
    carousel.addEventListener('mouseenter', pause)
    carousel.addEventListener('mouseleave', resume)
    carousel.addEventListener('focusin', pause)
    carousel.addEventListener('focusout', resume)

    return () => {
      stop()
      observer.disconnect()
      carousel.removeEventListener('mouseenter', pause)
      carousel.removeEventListener('mouseleave', resume)
      carousel.removeEventListener('focusin', pause)
      carousel.removeEventListener('focusout', resume)
    }
  }, [])

  return (
    <>
      <section className="border-y border-[#20282e] bg-[#070a0d] px-5 py-14 sm:px-10 lg:px-24 lg:py-16">
      <div className="max-w-[650px]">
        <p className="font-mono text-[7px] font-medium uppercase tracking-[0.16em] text-[#5fc8e8]">
          Engineered for real-world scale
        </p>
        <h2 className="mt-2 max-w-[510px] text-[27px] font-normal leading-[0.98] tracking-[-0.04em] text-[#eef1f2] sm:text-[32px]">
          Operational confidence, expressed in systems.
        </h2>
      </div>

      <dl className="mt-5 grid grid-cols-2 bg-[#0d1216] sm:grid-cols-4">
        {capabilities.map((capability) => (
          <div
            key={capability.value}
            className="min-h-[52px] border-b border-[#131b20] px-3 py-3 last:border-b-0 sm:border-b-0 sm:border-r sm:border-[#131b20] sm:last:border-r-0"
          >
            <dt className="font-mono text-[12px] leading-none tracking-[-0.02em] text-[#e0e5e7]">
              {capability.value}
            </dt>
            <dd className="mt-1 font-mono text-[6px] leading-none text-[#77838b]">
              {capability.label}
            </dd>
          </div>
        ))}
      </dl>
      </section>

      <section id="company" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-14 sm:px-10 lg:px-24 lg:py-20">
        <div className="max-w-[590px]">
          <h2 className="text-[30px] font-normal leading-[0.96] tracking-[-0.045em] text-[#eef1f2] sm:text-[34px]">
            Two engines. One technology company.
          </h2>
          <p className="mt-3 max-w-[510px] text-[12px] leading-[1.5] text-[#89939b]">
            We build critical systems for enterprises and turn durable technical insight into focused technology ventures.
          </p>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {engines.map((engine) => (
            <article
              key={engine.title}
              className="rounded-[5px] border border-[#202a31] bg-[#0c1115] px-4 py-4 sm:px-5 sm:py-[18px]"
            >
              <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#e5e9ea] sm:text-[21px]">
                {engine.title}
              </h3>
              <ul className="mt-5 space-y-1 font-mono text-[10px] leading-[1.25] text-[#8b979f]">
                {engine.points.map((point) => (
                  <li key={point}>- {point}</li>
                ))}
              </ul>
              <Link
                to={engine.to}
                className="mt-5 inline-flex items-center gap-1 rounded-[3px] border border-[#263039] px-3 py-2.5 text-[10px] font-medium text-[#dce1e3] transition-colors hover:border-[#53636e] hover:bg-[#10161a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {engine.action} <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="products" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-16 sm:px-10 lg:px-24 lg:py-20">
        <div className="max-w-[640px]">
          <h2 className="text-[31px] font-normal leading-[0.98] tracking-[-0.045em] text-[#eef1f2] sm:text-[38px]">
            Built systems. Real products.
          </h2>
          <p className="mt-3 max-w-[560px] text-[13px] leading-[1.55] text-[#89939b]">
            A focused ecosystem spanning communications, infrastructure, programmable finance, workforce intelligence, and operational assurance.
          </p>
        </div>

        <div
          ref={productCarouselRef}
          className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 pr-5 [scrollbar-color:#354148_transparent] [scrollbar-width:thin]"
          aria-label="FireSwitch products"
          tabIndex="0"
        >
          {products.map((product, productIndex) => (
            <article
              key={product.name}
              className="w-[290px] shrink-0 snap-start rounded-[14px] border border-[#202a31] bg-[#0c1115] p-[18px] sm:w-[330px]"
            >
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#61c8e8]">
                {product.category}
              </p>
              <h3 className="mt-4 text-[22px] font-semibold leading-none tracking-[-0.035em] text-[#edf1f2] sm:text-[25px]">
                {product.name}
              </h3>
              <p className="mt-4 min-h-[42px] text-[12px] leading-[1.45] text-[#8b969e] sm:text-[13px]">
                {product.description}
              </p>

              <div className="mt-4 rounded-[6px] border border-[#202b32] bg-[#0b1115] p-4">
                <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.08em]">
                  <span className="flex items-center gap-1.5 text-[#79dcb8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#70dfb6] shadow-[0_0_6px_#70dfb6]" />
                    System nominal
                  </span>
                  <span className="text-[#617078]">Trace / 08F4-A1</span>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2">
                  {product.modules.map((module, index) => (
                    <div key={module.label} className="min-w-0 text-center">
                      <div
                        className={`system-status-card flex h-11 items-center justify-center rounded-[4px] border text-[16px] ${
                          activeProductModules[productIndex] === index
                            ? 'system-status-card--active border-[#47bfe9] bg-[#0c2430] text-[#69d5f4] shadow-[0_0_13px_rgba(46,186,233,0.14)]'
                            : 'border-[#202a31] bg-[#11171b] text-[#8f9ba2]'
                        }`}
                        aria-hidden="true"
                      >
                        <WorkflowIcon name={module.icon} />
                      </div>
                      <p className={`mt-2 truncate font-mono text-[6px] uppercase tracking-[0.04em] transition-colors duration-[420ms] ${activeProductModules[productIndex] === index ? 'text-[#67d1ef]' : 'text-[#7c8890]'}`}>
                        {module.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex gap-3" aria-hidden="true">
                  <span className="h-px w-px bg-[#40505a]" />
                  <span className="h-px w-px bg-[#40505a]" />
                  <span className="h-px w-px bg-[#50bfe5] shadow-[0_0_4px_#50bfe5]" />
                </div>
              </div>

              <Link
                to={product.to}
                className="mt-4 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[#68cfee] transition-colors hover:text-[#a4e4f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#62cbed]"
              >
                Explore {product.name} <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          ))}
        </div>

        <Link
          to="/products"
          className="mt-1 inline-flex items-center gap-1 rounded-[4px] bg-[#f1f3f4] px-3 py-[10px] text-[9px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Explore all products <span aria-hidden="true">&rarr;</span>
        </Link>
      </section>

      <section id="engineering" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-16 sm:px-10 lg:px-24 lg:py-20">
        <div className="max-w-[680px]">
          <h2 className="text-[31px] font-normal leading-[0.98] tracking-[-0.045em] text-[#eef1f2] sm:text-[40px]">
            Engineering beneath the interface.
          </h2>
          <p className="mt-3 max-w-[570px] text-[13px] leading-[1.55] text-[#89939b] sm:text-[15px]">
            The platform is only as reliable as the architecture, compute, and operational controls beneath it.
          </p>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {engineeringCapabilities.map((capability, index) => (
            <article
              key={capability}
              className="min-h-[184px] rounded-[7px] border border-[#202a31] bg-[#0c1115] p-5 sm:min-h-[204px] sm:p-[21px]"
            >
              <p className="font-mono text-[9px] text-[#5ec9e9]">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-5 max-w-[490px] text-[19px] font-normal leading-[1.05] tracking-[-0.025em] text-[#e8ecee] sm:text-[21px]">
                {capability}
              </h3>
              <p className="mt-5 max-w-[480px] text-[11px] leading-[1.55] text-[#8a969e] sm:text-[12px]">
                Designed for deterministic behavior, observable operations, and sustained performance under demanding workloads.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="partnership" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-16 sm:px-10 lg:px-24 lg:py-20">
        <h2 className="max-w-[640px] text-[34px] font-normal leading-[0.98] tracking-[-0.05em] text-[#eef1f2] sm:text-[42px]">
          Built around the problem you&apos;re solving.
        </h2>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {engagementOptions.map((option) => (
            <article
              key={option.title}
              className="rounded-[7px] bg-[#12181c] p-6 sm:min-h-[177px] sm:p-7"
            >
              <h3 className="text-[22px] font-normal leading-none tracking-[-0.03em] text-[#e8ecee]">
                {option.title}
              </h3>
              <p className="mt-4 max-w-[490px] text-[12px] leading-[1.55] text-[#929ca3]">
                {option.description}
              </p>
              <Link
                to={option.to}
                className="mt-4 inline-flex items-center gap-1 rounded-[4px] border border-[#29343a] px-3 py-2 text-[9px] font-medium text-[#edf1f2] transition-colors hover:border-[#566872] hover:bg-[#172126] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {option.action} <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-[#20282e] bg-[#070a0d] px-5 py-16 sm:px-10 lg:px-24 lg:py-20">
        <div className="max-w-[690px]">
          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#5cc8e9]">
            The FireSwitch standard
          </p>
          <h2 className="mt-4 text-[32px] font-normal leading-[0.98] tracking-[-0.05em] text-[#eef1f2] sm:text-[40px]">
            We engineer intelligence into the <br />
            system—not onto the surface.
          </h2>
          <p className="mt-4 max-w-[615px] text-[14px] leading-[1.5] text-[#909ba3]">
            A disciplined architecture for reliable AI-native behavior, where every intelligent step is bounded by explicit system controls.
          </p>
        </div>

        <div className="mt-7 rounded-[7px] border border-[#202a31] bg-[#0c1115] p-5">
          <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.08em]">
            <p className="flex items-center gap-2 text-[#77ddb9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#70dfb6] shadow-[0_0_7px_#70dfb6]" />
              System nominal
            </p>
            <p className="text-[#68757d]">Trace / 08F4-A1</p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {standardStages.map((stage, index) => (
              <div
                key={stage}
                className={`flex min-h-[52px] items-center justify-center gap-2 rounded-[5px] border px-2 font-mono text-[7px] uppercase tracking-[0.06em] ${
                  index === 3
                    ? 'border-[#45bfe9] bg-[#0c2430] text-[#69d5f4] shadow-[0_0_15px_rgba(46,186,233,0.14)]'
                    : 'border-[#202a31] bg-[#11171b] text-[#8c989f]'
                }`}
              >
                <span className="text-[10px]">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-center leading-[1.2]">{stage}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex gap-3" aria-hidden="true">
            <span className="h-px w-px bg-[#42535b]" />
            <span className="h-px w-px bg-[#42535b]" />
            <span className="h-px w-px bg-[#50bfe5] shadow-[0_0_4px_#50bfe5]" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-[5px] border border-[#45bfe9] bg-[#0c202a] px-4 py-3 sm:flex-row sm:items-center">
          <p className="shrink-0 font-mono text-[8px] uppercase tracking-[0.08em] text-[#68d2f1] sm:w-[340px]">
            Selected / AI vector pipeline
          </p>
          <p className="text-[11px] leading-[1.4] text-[#d4dbde]">
            Models operate inside a typed, observable pipeline. Structured outputs return to deterministic application logic.
          </p>
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {standardPrinciples.map((principle) => (
            <article key={principle} className="min-h-[96px] border border-[#202a31] bg-[#0c1115] p-4">
              <h3 className="text-[12px] font-semibold leading-[1.2] text-[#e2e7e9]">
                {principle}
              </h3>
              <p className="mt-3 text-[9px] leading-[1.45] text-[#88949b]">
                Explicit boundaries, observable execution, and operational control by design.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="ventures" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-16 sm:px-10 lg:px-24 lg:py-20">
        <div className="max-w-[650px]">
          <h2 className="text-[32px] font-normal leading-[0.98] tracking-[-0.045em] text-[#eef1f2] sm:text-[38px]">
            Build what comes next.
          </h2>
          <p className="mt-3 max-w-[540px] text-[14px] leading-[1.55] text-[#909ba3]">
            FireSwitch co-builds focused technology ventures from technical thesis through scalable operation.
          </p>
        </div>

        <div className="mt-6 rounded-[7px] border border-[#202a31] bg-[#0c1115] p-5">
          <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.08em]">
            <p className="flex items-center gap-2 text-[#77ddb9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#70dfb6] shadow-[0_0_7px_#70dfb6]" />
              System nominal
            </p>
            <p className="text-[#68757d]">Trace / 08F4-A1</p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-5">
            {ventureStages.map((stage, index) => (
              <div key={stage} className="flex min-h-[52px] items-center border-l-[4px] border-[#61cef0] pl-2">
                <span className="font-mono text-[15px] uppercase tracking-[-0.03em] text-[#a6b0b6]">
                  {stage}
                </span>
                {index < ventureStages.length - 1 && (
                  <span className="ml-auto hidden font-mono text-[10px] text-[#59666e] sm:block" aria-hidden="true">→</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <Link
          to="/partnership"
          className="mt-6 inline-flex items-center gap-1 rounded-[4px] bg-[#f1f3f4] px-3 py-[10px] text-[9px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Explore Venture Building <span aria-hidden="true">&rarr;</span>
        </Link>
      </section>

      <section className="border-b border-[#20282e] bg-[#070a0d] px-5 py-16 sm:px-10 lg:px-24 lg:py-20">
        <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#5cc8e9]">
          Engineered across. Connected globally.
        </p>
        <h2 className="mt-4 text-[33px] font-normal leading-[0.98] tracking-[-0.05em] text-[#eef1f2] sm:text-[40px]">
          Africa. UK. Global corridors.
        </h2>

        <div className="mt-12">
          <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.08em]">
            <p className="flex items-center gap-2 text-[#77ddb9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#70dfb6] shadow-[0_0_7px_#70dfb6]" />
              System nominal
            </p>
            <p className="text-[#68757d]">Trace / 08F4-A1</p>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-4">
            {corridors.map((corridor, index) => (
              <div
                key={corridor}
                className={`flex h-[52px] items-center justify-center rounded-full border px-4 font-mono text-[8px] uppercase tracking-[0.06em] ${
                  index === 1
                    ? 'border-[#45bfe9] bg-[#0c202a] text-[#69d5f4] shadow-[0_0_16px_rgba(46,186,233,0.16)]'
                    : 'border-[#202a31] bg-[#11171b] text-[#8c989f]'
                }`}
              >
                {corridor}
              </div>
            ))}
          </div>

          <div className="mt-5 flex gap-5" aria-hidden="true">
            <span className="h-1 w-1 rounded-full bg-[#43545d]" />
            <span className="h-1 w-1 rounded-full bg-[#43545d]" />
            <span className="h-1 w-1 rounded-full bg-[#50bfe5] shadow-[0_0_4px_#50bfe5]" />
          </div>
        </div>
      </section>

      <section className="border-b border-[#20282e] bg-[#070a0d] px-5 py-16 sm:px-10 lg:px-24 lg:py-20">
        <div className="max-w-[650px]">
          <h2 className="text-[34px] font-normal leading-[0.98] tracking-[-0.05em] text-[#eef1f2] sm:text-[42px]">
            Have a system worth building?
          </h2>
          <p className="mt-4 max-w-[560px] text-[14px] leading-[1.55] text-[#909ba3]">
            Bring us the technical problem, product thesis, or infrastructure constraint. We&apos;ll start with the system.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/partnership"
              className="inline-flex items-center gap-1 rounded-[4px] bg-[#f1f3f4] px-3 py-[10px] text-[9px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Initiate Partnership <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              to="/engineering"
              className="inline-flex items-center gap-1 rounded-[4px] border border-[#29343a] px-3 py-[10px] text-[9px] font-semibold text-[#edf1f2] transition-colors hover:border-[#566872] hover:bg-[#121a1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Engineering <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default MainSection
