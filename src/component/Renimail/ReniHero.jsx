import { Link } from 'react-router-dom'

const deliveryStages = ['Message', 'Routing', 'Reputation', 'Delivery', 'Inbox']

const ReniHero = () => {
  return (
    <section className="border-b border-[#1a2228] bg-[#090c0f]" aria-labelledby="renimail-title">
      <div className="px-5 py-14 sm:px-[70px] sm:py-[68px]">
        <div className="max-w-[906px]">
          <p className="font-mono text-[8px] font-medium uppercase tracking-[0.16em] text-[#63cbed]">
            Communication infrastructure
          </p>

          <h1 id="renimail-title" className="mt-3 max-w-[610px] text-[32px] font-normal leading-[1.03] tracking-[-0.05em] text-[#eff2f3] sm:text-[38px]">
            High-throughput email delivery powered by intelligent routing and deliverability systems.
          </h1>

          <p className="mt-3 max-w-[600px] text-[14px] leading-[1.55] text-[#8f9aa2]">
            ReniMail is engineered as an operational system: observable, bounded, and designed for reliable decisions.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href="#renimail-system"
              className="inline-flex h-[33px] items-center rounded-[4px] bg-[#f1f3f4] px-[13px] text-[10px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Try ReniMail <span className="ml-1" aria-hidden="true">-&gt;</span>
            </a>
            <Link
              to="/architecture"
              className="inline-flex h-[33px] items-center rounded-[4px] border border-[#263139] bg-[#0d1114] px-[13px] text-[10px] font-semibold text-[#dce2e5] transition-colors hover:border-[#41525c] hover:bg-[#131a1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63cbed]"
            >
              Explore architecture <span className="ml-1" aria-hidden="true">-&gt;</span>
            </Link>
          </div>

          <div id="renimail-system" className="mt-[22px] rounded-[7px] border border-[#202a31] bg-[#0d1114] p-[22px] sm:p-[22px]">
            <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.08em]">
              <p className="flex items-center gap-1.5 text-[#78ddb9]">
                <span className="h-[5px] w-[5px] rounded-full bg-[#75e5b9] shadow-[0_0_7px_#75e5b9]" />
                System nominal
              </p>
              <p className="text-[#66737b]">Trace / 08F4-A1</p>
            </div>

            <div className="mt-[19px] grid gap-[7px] sm:grid-cols-5">
              {deliveryStages.map((stage) => {
                const isActive = stage === 'Reputation'

                return (
                  <div
                    key={stage}
                    className={`relative flex h-[53px] items-center justify-center rounded-[5px] border px-3 font-mono text-[7px] uppercase tracking-[0.04em] ${
                      isActive
                        ? 'border-[#4fbde4] bg-[#102029] text-[#70cdec] shadow-[0_0_14px_rgba(67,182,220,0.12)]'
                        : 'border-[#202a31] bg-[#10161a] text-[#818d94]'
                    }`}
                  >
                    {stage}
                    <span className="absolute right-[5px] top-1/2 -translate-y-1/2 text-[#53616a]" aria-hidden="true">→</span>
                  </div>
                )
              })}
            </div>

            <div className="mt-[19px] flex gap-[13px]" aria-hidden="true">
              <span className="h-[3px] w-[3px] rounded-full bg-[#54c5e8] shadow-[0_0_5px_#54c5e8]" />
              <span className="h-[2px] w-[2px] rounded-full bg-[#526069]" />
              <span className="h-[2px] w-[2px] rounded-full bg-[#526069]" />
              <span className="h-[3px] w-[3px] rounded-full bg-[#54c5e8] shadow-[0_0_5px_#54c5e8]" />
              <span className="h-[2px] w-[2px] rounded-full bg-[#526069]" />
              <span className="h-[2px] w-[2px] rounded-full bg-[#526069]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ReniHero
