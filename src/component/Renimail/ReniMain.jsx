import { Link } from 'react-router-dom'

const capabilities = [
  'High-throughput delivery',
  'Adaptive routing',
  'Inbox placement',
  'Spam protection',
  'Intelligent decision-making',
]

const systemStages = ['Input', 'Policy', 'Intelligence', 'Structured decision', 'Operation']

const ReniMain = () => {
  return (
    <>
      <section className="border-b border-[#1a2228] bg-[#090c0f]" aria-labelledby="capabilities-title">
        <div className="px-5 py-14 sm:px-[80px] sm:py-[68px]">
          <div className="max-w-[906px]">
            <h2 id="capabilities-title" className="text-[32px] font-normal leading-[1.04] tracking-[-0.045em] text-[#eff2f3] sm:text-[38px]">
              Capabilities and intelligent systems
            </h2>
            <p className="mt-3 max-w-[550px] text-[14px] leading-[1.55] text-[#8f9aa2]">
              Intelligent decisions are embedded into explicit workflows—not attached as an opaque surface layer.
            </p>

            <ol className="mt-7 grid gap-x-5 gap-y-3 font-mono text-[8px] tracking-[0.02em] text-[#a0abb1] sm:grid-cols-5 sm:gap-x-4">
              {capabilities.map((capability, index) => (
                <li key={capability} className="min-w-0 break-words">
                  <span className="mr-3 text-[#8a969d]">{String(index + 1).padStart(2, '0')}</span>
                  {capability}
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-[7px] border border-[#202a31] bg-[#0d1114] p-[22px]">
              <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.08em]">
                <p className="flex items-center gap-1.5 text-[#78ddb9]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#75e5b9] shadow-[0_0_7px_#75e5b9]" />
                  System nominal
                </p>
                <p className="text-[#66737b]">Trace / 08F4-A1</p>
              </div>

              <div className="mt-[19px] grid gap-[7px] sm:grid-cols-5">
                {systemStages.map((stage) => {
                  const isActive = stage === 'Intelligence'

                  return (
                    <div
                      key={stage}
                      className={`flex h-[53px] items-center justify-center rounded-[5px] border px-3 text-center font-mono text-[7px] uppercase tracking-[0.02em] ${
                        isActive
                          ? 'border-[#4fbde4] bg-[#102029] text-[#70cdec] shadow-[0_0_14px_rgba(67,182,220,0.12)]'
                          : 'border-[#202a31] bg-[#10161a] text-[#818d94]'
                      }`}
                    >
                      {stage}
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

      <section className="border-y border-[#1a2228] border-t-[#3dbbe5] bg-[#090c0f]" aria-labelledby="renimail-cta-title">
        <div className="px-5 py-14 sm:px-[76px] sm:py-[66px]">
          <div className="max-w-[500px]">
            <h2 id="renimail-cta-title" className="text-[32px] font-normal leading-tight tracking-[-0.045em] text-[#eff2f3] sm:text-[38px]">
              Put ReniMail to work.
            </h2>
            <p className="mt-3 max-w-[430px] text-[14px] leading-[1.55] text-[#8f9aa2]">
              Start with the operational requirement and evaluate the system architecture with FireSwitch.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#renimail-system"
                className="inline-flex h-[33px] items-center rounded-[4px] bg-[#f1f3f4] px-[13px] text-[10px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Try ReniMail <span className="ml-1" aria-hidden="true">-&gt;</span>
              </a>
              <Link
                to="/partnership"
                className="inline-flex h-[33px] items-center rounded-[4px] border border-[#263139] bg-[#0d1114] px-[13px] text-[10px] font-semibold text-[#dce2e5] transition-colors hover:border-[#41525c] hover:bg-[#131a1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63cbed]"
              >
                Initiate Partnership <span className="ml-1" aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ReniMain
