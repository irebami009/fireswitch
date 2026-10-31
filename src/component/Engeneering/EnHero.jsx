const systemStages = [
  'Request',
  'Control plane',
  'Workers',
  'Intelligence',
  'System of record',
]

const EnHero = () => {
  return (
    <section id="engineering" className="border-b border-[#20282e] bg-[#070a0d] px-5 py-14 sm:px-10 lg:px-24 lg:py-16">
      <div className="mx-auto max-w-[1248px]">
        <div className="max-w-[590px]">
          <p className="font-mono text-[8px] font-medium uppercase tracking-[0.16em] text-[#5fc8e8]">
            Systems engineering
          </p>
          <h1 className="mt-3 max-w-[560px] text-[34px] font-normal leading-[0.96] tracking-[-0.045em] text-[#eef1f2] sm:text-[40px] lg:text-[42px]">
            Engineering for systems that cannot afford ambiguity.
          </h1>
          <p className="mt-4 max-w-[560px] text-[13px] leading-[1.55] text-[#8c979f] sm:text-[14px]">
            Architecture, intelligent workflows, programmable rails, and infrastructure built for demanding operational environments.
          </p>
        </div>

        <div className="mt-6 rounded-[7px] border border-[#1e292f] bg-[#0c1115] p-4 shadow-[0_20px_40px_rgba(0,0,0,0.12)] sm:p-5">
          <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.08em]">
            <p className="flex items-center gap-2 text-[#78ddb9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#75e5b9] shadow-[0_0_8px_#75e5b9]" />
              System nominal
            </p>
            <p className="text-[#69757c]">Trace / 08F4-A1</p>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {systemStages.map((stage, index) => (
              <div
                key={stage}
                className="relative flex h-12 items-center justify-center rounded-[5px] border border-[#202a31] bg-[#10161a] px-3 font-mono text-[7px] uppercase tracking-[0.06em] text-[#87939a]"
              >
                {stage}
                {index < systemStages.length - 1 && (
                  <span className="absolute right-[-7px] z-10 hidden h-px w-3 bg-[#334049] lg:block" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-3" aria-hidden="true">
            <span className="h-px w-px bg-[#44545d]" />
            <span className="h-px w-px bg-[#44545d]" />
            <span className="h-px w-px bg-[#4fbde4] shadow-[0_0_4px_#4fbde4]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default EnHero
