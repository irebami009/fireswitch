import { useState } from 'react'

const partnershipRoutes = [
  'Enterprise Engineering / Systems Modernization',
  'Venture Co-Building / Incubation',
  'Product Integration / Enterprise Licensing',
]

const PartHero = () => {
  const [selectedRoute, setSelectedRoute] = useState(partnershipRoutes[0])

  return (
    <section className="border-y border-[#1a2228] bg-[#090c0f]" aria-labelledby="partnership-title">
      <div className="min-h-[465px] px-5 py-14 sm:px-[70px] sm:py-[42px]">
        <p className="font-mono text-[8px] font-medium uppercase tracking-[0.16em] text-[#66cbed]">
          Partnership dispatcher
        </p>

        <h1 id="partnership-title" className="mt-3 text-[32px] font-normal leading-tight tracking-[-0.045em] text-[#f0f3f4] sm:text-[38px]">
          What are you looking to build?
        </h1>

        <p className="mt-2 text-sm text-[#909aa2]">
          Choose the route that best matches the technical outcome.
        </p>

        <div className="mt-7 max-w-[594px]">
          <p className="font-mono text-[8px] font-medium uppercase tracking-[0.1em] text-[#65cbed]">
            Step 01 / 03
          </p>

          <div className="mt-5 space-y-[23px]" role="radiogroup" aria-label="Partnership route">
            {partnershipRoutes.map((route) => {
              const isSelected = selectedRoute === route

              return (
                <button
                  key={route}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedRoute(route)}
                  className={`flex h-[43px] w-full items-center justify-between rounded-[4px] border px-[14px] text-left text-[11px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#66cbed] ${
                    isSelected
                      ? 'border-[#4fbce3] bg-[#102028] text-[#e7ecef]'
                      : 'border-[#202930] bg-[#0d1114] text-[#d0d6da] hover:border-[#3e5965] hover:bg-[#10171b]'
                  }`}
                >
                  <span>{route}</span>
                  <span
                    className={`h-[7px] w-[7px] rounded-full border ${
                      isSelected
                        ? 'border-[#60c7e8] bg-[#60c7e8] shadow-[0_0_7px_rgba(96,199,232,0.6)]'
                        : 'border-[#53616a] bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex items-center gap-2">
            <button
              type="button"
              className="h-[33px] rounded-[4px] border border-[#263139] bg-[#0d1114] px-[13px] text-[10px] font-medium text-[#dce1e4] transition-colors hover:border-[#3f515b] hover:bg-[#131a1e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#66cbed]"
            >
              Back
            </button>
            <button
              type="button"
              className="h-[33px] rounded-[4px] bg-[#f0f2f3] px-[14px] text-[10px] font-semibold text-[#11171b] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Continue <span aria-hidden="true">-&gt;</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PartHero
