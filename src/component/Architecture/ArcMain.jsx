import { Link } from 'react-router-dom'

const systemStages = [
  'Request',
  'Control plane',
  'Workers',
  'Intelligence',
  'System of record',
]

const disciplines = [
  'Deterministic AI',
  'Async Compute',
  'Data Sovereignty',
  'Compute Efficiency',
  'Example System Architecture',
  'Engineering Engagement',
]

const ArcMain = () => {
  return (
    <>
      <section id="architecture" aria-labelledby="architecture-heading" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-14 sm:px-10 sm:py-16 lg:px-24 lg:py-20">
        <div className="mx-auto max-w-[1248px]">
          <div className="max-w-[690px]">
            <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#62cbed]">
              The FireSwitch standard
            </p>
            <h1 id="architecture-heading" className="mt-3 text-[36px] font-normal leading-[0.98] tracking-[-0.045em] text-[#eef1f2] sm:text-[42px]">
              System intelligence, disciplined by architecture.
            </h1>
            <p className="mt-4 max-w-[620px] text-[14px] leading-[1.5] text-[#8c979f] sm:text-[15px]">
              Enterprise architecture for deterministic AI, decoupled compute, sovereign data, and efficient execution.
            </p>
          </div>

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
                const isIntelligence = stage === 'Intelligence'

                return (
                  <div
                    key={stage}
                    className={`relative flex h-14 items-center justify-center rounded-[5px] border px-3 font-mono text-[8px] uppercase tracking-[0.06em] ${
                      isIntelligence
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

      <section aria-labelledby="disciplines-heading" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-14 sm:px-10 sm:py-16 lg:px-24 lg:py-20">
        <div className="mx-auto max-w-[1248px]">
          <h2 id="disciplines-heading" className="text-[32px] font-normal leading-tight tracking-[-0.045em] text-[#eef1f2] sm:text-[36px]">
            Disciplines and operating model
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((discipline, index) => (
              <article key={discipline} className="min-h-[148px] rounded-[5px] border border-[#1e292f] bg-[#0c1013] px-4 py-4 sm:px-5">
                <p className="font-mono text-[9px] font-medium text-[#62cbed]">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-[16px] font-normal leading-tight text-[#e0e5e7]">{discipline}</h3>
                <p className="mt-4 max-w-[340px] text-[10px] leading-[1.5] text-[#8a969e]">
                  Explicit architecture, observable execution, and clear operational ownership from first principles through production.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="partnership-heading" className="border-b border-[#20282e] bg-[#080c0f] px-5 py-14 sm:px-10 sm:py-16 lg:px-24 lg:py-20">
        <div className="mx-auto max-w-[1248px]">
          <h2 id="partnership-heading" className="text-[32px] font-normal leading-tight tracking-[-0.045em] text-[#eef1f2] sm:text-[36px]">
            Start with the system.
          </h2>
          <p className="mt-2 max-w-[620px] text-[13px] leading-[1.5] text-[#8c979f] sm:text-[14px]">
            Bring the technical constraint, operating requirement, or venture thesis. FireSwitch will frame the architecture and the path forward.
          </p>
          <Link
            to="/partnership"
            className="mt-5 inline-flex items-center gap-1.5 rounded-[4px] bg-[#f3f5f6] px-4 py-3 text-[10px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Initiate Partnership <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default ArcMain
