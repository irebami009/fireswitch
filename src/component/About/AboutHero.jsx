import { Link } from 'react-router-dom'

const AboutHero = () => {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative isolate h-[620px] overflow-hidden border-b border-[#20282e] bg-[#070a0d] px-5 pt-12 sm:h-[458px] sm:px-16 sm:pt-[6px] lg:px-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          position: 'absolute',
          background:
            'radial-gradient(ellipse 42% 52% at 82% 55%, rgba(38,58,79,0.11), transparent 72%), radial-gradient(ellipse 46% 58% at 18% 20%, rgba(27,43,58,0.10), transparent 74%), linear-gradient(180deg, #070a0d 0%, #080b0f 74%, #090d12 100%)',
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-x-0 top-0 z-[4] border-b border-[#26303a]"
        style={{
          position: 'absolute',
          zIndex: 4,
          bottom: '82px',
          paddingLeft: 'clamp(20px, 6.86vw, 96px)',
          paddingRight: 'clamp(20px, 6.86vw, 96px)',
          paddingTop: '6px',
          background:
            'linear-gradient(180deg, rgba(9,14,18,0.72) 0%, rgba(11,18,24,0.64) 72%, rgba(20,31,43,0.58) 100%)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          boxShadow: 'inset 0 18px 40px rgba(46,75,96,0.025)',
        }}
      >
        <div className="relative z-[6] mx-auto max-w-[1248px]">
          <div className="max-w-[650px]">
          <p className="font-mono text-[8px] font-medium uppercase leading-none tracking-[0.16em] text-[#66c7e7]">
            Our story
          </p>
          <h1
            id="about-heading"
            className="mt-[10px] text-[34px] font-normal leading-[1.08] tracking-[-0.045em] text-[#eef1f2]"
          >
            ABOUT FIRESWITCH
          </h1>
          <p className="mt-[10px] text-[16px] leading-[1.35] tracking-[-0.01em] text-[#7d89a1]">
            Engineering Intelligent Systems. Building What Comes Next.
          </p>

          <div className="mt-[12px] max-w-[650px] space-y-[10px] text-[12px] leading-[1.55] text-[#89949d]">
            <p>
              FireSwitch Technologies is an AI-native engineering company and venture builder creating high-performance
              software, intelligent infrastructure, and scalable digital platforms.
            </p>
            <p>
              We bring together deep systems engineering and product execution to help enterprises solve complex
              technical challenges and help ambitious founders turn ideas into enduring technology businesses.
            </p>
          </div>

          <div className="mt-[18px] flex flex-wrap gap-[8px]">
            <Link
              to="/engineering"
              className="inline-flex h-[31px] items-center gap-1.5 rounded-[4px] border border-[#263039] bg-[#151a1ee8] px-[14px] text-[10px] font-semibold text-[#dce1e3] backdrop-blur-sm transition-colors hover:border-[#53636e] hover:bg-[#1a2024] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Our Engineering <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/partnership"
              className="inline-flex h-[31px] items-center rounded-[4px] bg-[#f3f5f6] px-[13px] text-[10px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Build With FireSwitch
            </Link>
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute left-[-22px] z-[3] select-none whitespace-nowrap leading-[0.72] text-[#223d49]"
        style={{
          position: 'absolute',
          zIndex: 3,
          bottom: '-18px',
          fontSize: 'clamp(180px, 20vw, 260px)',
          fontWeight: 900,
          letterSpacing: '-0.065em',
          transform: 'scaleX(0.9)',
          transformOrigin: 'left bottom',
        }}
        aria-hidden="true"
      >
        ABOUT
      </div>

      <svg
        className="pointer-events-none absolute z-[2] text-[#313c49] opacity-80"
        style={{ position: 'absolute', zIndex: 5, right: '-72px', bottom: '-18px', width: '360px', height: '400px' }}
        viewBox="0 0 315 330"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="0.9" vectorEffect="non-scaling-stroke">
          <path d="M22 330L156 91L214 330" />
          <path d="M156 91H315V0" />
          <path d="M214 330V257H315" />
          <path d="M156 91L91 330" />
          <path d="M156 91L315 91" />
          <path d="M214 330L315 216" />
          <path d="M91 330L315 330" />
          <path d="M156 91L315 0" />
          <path d="M214 330L315 257" />
          <path d="M56 330L156 91" />
        </g>
      </svg>

      <div
        className="pointer-events-none absolute bottom-0 left-0 z-[2] h-[82px] w-full border-t border-[#26303a]"
        style={{
          position: 'absolute',
          zIndex: 2,
          background:
            'linear-gradient(180deg, rgba(24,38,54,0.62) 0%, rgba(13,24,35,0.78) 48%, rgba(8,13,19,0.92) 100%)',
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)',
          boxShadow: 'inset 0 18px 34px rgba(42,72,96,0.055)',
        }}
        aria-hidden="true"
      />
    </section>
  )
}

export default AboutHero
