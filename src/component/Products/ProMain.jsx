import { Link } from 'react-router-dom'

const products = [
  {
    category: 'Communication infrastructure',
    name: 'ReniMail',
    description: 'High-throughput email delivery powered by intelligent routing and deliverability systems.',
  },
  {
    category: 'Infrastructure intelligence',
    name: 'WatchDog',
    description: 'Daemon-level network telemetry and autonomous anomaly mitigation for Linux.',
  },
  {
    category: 'Programmable finance',
    name: 'ReniTrust',
    description: 'Programmable multi-party escrow with deterministic state-machine settlement and automated verification.',
  },
  {
    category: 'Workforce intelligence',
    name: 'Zofu',
    description: 'Intelligent workforce operations built around structured, explainable decisions.',
  },
  {
    category: 'Operational assurance',
    name: 'ValSafe',
    description: 'Operational and compliance workflows that turn validation into reliable decisions.',
  },
]

const systemStages = ['Observe', 'Decide', 'Execute', 'Verify', 'Learn']

const ProMain = () => {
  return (
    <>
      <section aria-labelledby="products-heading" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-14 sm:px-10 sm:py-16 lg:px-24 lg:py-20">
        <div className="mx-auto max-w-[1248px]">
          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#62cbed]">
            Product ecosystem
          </p>
          <h1 id="products-heading" className="mt-3 text-[36px] font-normal leading-[0.98] tracking-[-0.045em] text-[#eef1f2] sm:text-[42px]">
            Built systems. Real products.
          </h1>
          <p className="mt-3 max-w-[560px] text-[14px] leading-[1.5] text-[#8c979f] sm:text-[15px]">
            Operational products organized around the systems they make more reliable.
          </p>

          <div className="mt-10">
            {products.map(({ category, name, description }) => (
              <article key={name} className="grid gap-5 border-b border-[#1d252a] py-7 first:border-t sm:grid-cols-[minmax(180px,1fr)_minmax(270px,1.2fr)_auto] sm:items-center sm:gap-8">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.13em] text-[#62cbed]">{category}</p>
                  <h2 className="mt-2 text-[24px] font-normal leading-none tracking-[-0.035em] text-[#e8edef]">{name}</h2>
                </div>
                <p className="max-w-[390px] text-[12px] leading-[1.45] text-[#8c979f]">{description}</p>
                <Link
                  to={name === 'ReniMail' ? '/products/renimail' : `#${name.toLowerCase()}`}
                  className="inline-flex w-fit items-center gap-1.5 rounded-[5px] border border-[#263038] bg-[#0c1115] px-3.5 py-2.5 text-[10px] font-semibold text-[#e1e6e8] transition-colors hover:border-[#4a5b65] hover:bg-[#12191e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#62cbed]"
                >
                  Explore {name} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="standard-heading" className="border-b border-[#20282e] bg-[#080c0f] px-5 py-14 sm:px-10 sm:py-16 lg:px-24 lg:py-20">
        <div className="mx-auto max-w-[1248px]">
          <h2 id="standard-heading" className="max-w-[660px] text-[36px] font-normal leading-[0.98] tracking-[-0.045em] text-[#eef1f2] sm:text-[42px]">
            One engineering standard across every domain.
          </h2>

          <div className="mt-7 rounded-[7px] border border-[#202a31] bg-[#0c1115] p-5 sm:p-6">
            <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.08em]">
              <p className="flex items-center gap-2 text-[#78ddb9]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#75e5b9] shadow-[0_0_8px_#75e5b9]" />
                System nominal
              </p>
              <p className="text-[#69757c]">Trace / 08F4-A1</p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {systemStages.map((stage, index) => {
                const isVerification = stage === 'Verify'

                return (
                  <div
                    key={stage}
                    className={`relative flex h-14 items-center justify-center rounded-[5px] border px-3 font-mono text-[8px] uppercase tracking-[0.06em] ${
                      isVerification
                        ? 'border-[#3eafd0] bg-[#102029] text-[#72d2ef] shadow-[0_0_14px_rgba(67,182,220,0.12)]'
                        : 'border-[#202a31] bg-[#10161a] text-[#87939a]'
                    }`}
                  >
                    {stage}
                    {index < systemStages.length - 1 && (
                      <span className="absolute right-[-10px] z-10 hidden h-px w-4 bg-[#334049] lg:block" aria-hidden="true" />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="mt-5 flex gap-4" aria-hidden="true">
              <span className="h-1 w-1 rounded-full bg-[#44545d]" />
              <span className="h-1 w-1 rounded-full bg-[#44545d]" />
              <span className="h-1 w-1 rounded-full bg-[#4fbde4] shadow-[0_0_4px_#4fbde4]" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ProMain
