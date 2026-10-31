import { Link } from 'react-router-dom'

const disciplines = [
  'High-Concurrency Systems',
  'AI-Native Workflows',
  'Programmable Settlement',
  'Infrastructure Reliability',
  'Technical Methodology',
  'Engagement Models',
]

const EnMain = () => {
  return (
    <>
      <section
        aria-labelledby="disciplines-heading"
        className="bg-[#070a0d] px-5 py-14 sm:px-10 sm:py-16 lg:px-24 lg:py-20"
      >
        <div className="mx-auto max-w-[1248px]">
          <h2
            id="disciplines-heading"
            className="text-[32px] font-normal leading-tight tracking-[-0.045em] text-[#eef1f2] sm:text-[36px]"
          >
            Disciplines and operating model
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((discipline, index) => (
              <article
                key={discipline}
                className="min-h-[142px] rounded-[5px] border border-[#1e292f] bg-[#0c1013] px-4 py-4 sm:px-5"
              >
                <p className="font-mono text-[9px] font-medium text-[#62cbed]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-[15px] font-normal leading-tight text-[#e0e5e7]">
                  {discipline}
                </h3>
                <p className="mt-4 max-w-[340px] text-[10px] leading-[1.5] text-[#8a969e]">
                  Explicit architecture, observable execution, and clear operational ownership from first principles through production.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="consultation-heading"
        className="border-y border-[#20282e] bg-[#080c0f] px-5 py-14 sm:px-10 sm:py-16 lg:px-24 lg:py-20"
      >
        <div className="mx-auto max-w-[1248px]">
          <h2
            id="consultation-heading"
            className="text-[32px] font-normal leading-tight tracking-[-0.045em] text-[#eef1f2] sm:text-[36px]"
          >
            Start with the system.
          </h2>
          <p className="mt-2 max-w-[620px] text-[13px] leading-[1.5] text-[#8c979f] sm:text-[14px]">
            Bring the technical constraint, operating requirement, or venture thesis. FireSwitch will frame the architecture and the path forward.
          </p>
          <Link
            to="/partnership"
            className="mt-5 inline-flex items-center gap-1.5 rounded-[4px] bg-[#f3f5f6] px-4 py-3 text-[10px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Request enterprise consultation <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default EnMain

