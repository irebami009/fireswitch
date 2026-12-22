import { Link } from 'react-router-dom'

const storyParagraphs = [
  'We engineer the foundations that modern digital businesses depend on \u2014 from high-concurrency backends and cloud infrastructure to intelligent data pipelines and programmable financial systems.',
  'Our approach integrates artificial intelligence into the underlying architecture of our systems, enabling software to process information, automate complex workflows, and operate with greater precision.',
  'Through our engineering practice and proprietary product ecosystem, we work across two connected disciplines: building robust systems for businesses and developing software ventures designed to scale.',
  'We don\u2019t just build software that works. We engineer systems designed for what comes next.',
]

const disciplines = ['Idea', 'Architecture', 'Product', 'Infrastructure', 'Scale']

const audiences = [
  {
    title: 'Enterprise Technology Teams:',
    description:
      'For organizations modernizing legacy systems, scaling backend infrastructure, or integrating intelligence into existing platforms.',
  },
  {
    title: 'Founders & Venture Partners:',
    description:
      'For teams seeking a technical partner to architect, build, and scale new software ventures.',
  },
  {
    title: 'Businesses Building Digital Infrastructure:',
    description:
      'For organizations evaluating platforms, integrations, and technical capabilities that support their operations.',
  },
]

const AboutMain = () => {
  return (
    <div className="bg-[#080a0b] text-[#909ba3]">
      <section
        aria-labelledby="who-we-are"
        className="min-h-[489px] border-b border-[#20282e] px-6 py-12 sm:px-16 sm:pb-[62px] sm:pt-5 lg:px-24"
      >
        <div className="mx-auto max-w-[1120px]">
          <h2
            id="who-we-are"
            className="text-[30px] font-normal leading-tight tracking-[-0.04em] text-[#eef1f2] sm:text-[34px]"
          >
            WHO WE ARE
          </h2>
          <p className="mt-1 text-[16px] leading-[1.5] text-[#929ca4] sm:!text-[16px]">
            Beyond Software Development, into Systems Thinking.
          </p>
          <p className="mt-3 text-[13px] leading-[1.6] sm:!text-[13px]">
            <strong className="font-semibold text-[#aeb8bf]">At FireSwitch,</strong> we approach technology from the
            inside out.
          </p>

          <div className="mt-5 max-w-[650px] space-y-5 text-[13px] leading-[1.6] sm:!text-[13px]">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ol
            aria-label="Our process"
            className="mt-5 grid max-w-[900px] grid-cols-1 gap-3 sm:-ml-[31px] sm:grid-cols-5 sm:gap-0"
          >
            {disciplines.map((discipline) => (
              <li
                key={discipline}
                className="flex h-[54px] items-center border-l-[3px] border-[#66c7e7] px-2 font-mono text-[11px] uppercase text-[#929ca4] sm:px-2.5 sm:!text-[11px]"
              >
                <span>{discipline}</span>
                <span className="ml-auto text-[#53626a]" aria-hidden="true">-</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="who-we-work-with"
        className="min-h-[507px] border-b border-[#20282e] px-6 py-12 sm:px-[71px] sm:py-14 lg:px-24"
      >
        <div className="mx-auto max-w-[1120px]">
          <h2
            id="who-we-work-with"
            className="text-[30px] font-normal leading-tight tracking-[-0.04em] text-[#eef1f2] sm:text-[36px]"
          >
            WHO WE WORK WITH
          </h2>
          <p className="mt-1 text-[16px] leading-[1.5] text-[#929ca4] sm:!text-[16px]">
            Complex Challenges, Ambitious Ideas, Shared Execution.
          </p>

          <div className="mt-4 max-w-[760px] space-y-4 text-[13px] leading-[1.6] sm:!text-[13px]">
            {audiences.map(({ title, description }) => (
              <p key={title}>
                <strong className="block font-semibold text-[#66c7e7]">{title}</strong>
                {description}
              </p>
            ))}
          </div>

          <blockquote className="mt-5 max-w-[760px] text-[13px] italic leading-[1.6] text-[#929ca4] sm:!text-[13px]">
            {'\u201C'}We bring engineering depth and product execution together to help turn complex technical requirements into
            practical systems{'”'}
          </blockquote>
          <Link
            to="/partnership"
            className="mt-5 inline-flex h-[30px] items-center gap-1 rounded-[4px] bg-[#f1f3f4] px-3 text-[10px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:!text-[10px]"
          >
            Start a Conversation <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="about-founder"
        className="min-h-[694px] border-b border-[#20282e] px-6 py-12 sm:px-[66px] sm:py-16 lg:px-24"
      >
        <div className="relative mx-auto min-h-[564px] max-w-[1120px] border-l border-[#66c7e7] pl-4 sm:pl-5">
          <h2
            id="about-founder"
            className="text-center text-[30px] font-normal leading-tight tracking-[-0.04em] text-[#eef1f2] sm:text-[34px]"
          >
            ABOUT THE FOUNDER
          </h2>
          <p className="mt-1 text-center text-[14px] uppercase tracking-[0.02em] text-[#929ca4] sm:!text-[14px]">
            Lorem ipsum dolor basit amet
          </p>

          <figure className="mx-auto mt-6 w-[136px] text-center sm:absolute sm:right-0 sm:top-[70px] sm:mt-0">
            <div className="h-[174px] border-2 border-[#66c7e7] bg-[#d7d7d7]" aria-hidden="true" />
            <figcaption className="bg-[#66c7e7] px-2 py-2 text-[#071116]">
              <span className="block text-[9px] font-semibold uppercase sm:!text-[9px]">CEO &amp; Founder</span>
              <span className="mt-1 block text-[12px] font-medium uppercase sm:!text-[12px]">Ayodele Timothy</span>
            </figcaption>
          </figure>

          <div className="mt-8 space-y-4 text-[13px] leading-[1.6] sm:mt-[250px] sm:!text-[13px]">
            <p>
              <strong className="font-semibold text-[#aeb8bf]">At FireSwitch,</strong> we approach technology from the
              inside out.
            </p>
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-cta"
        className="min-h-[264px] border-b border-[#20282e] px-6 py-12 sm:px-[66px] sm:pb-14 sm:pt-[62px] lg:px-24"
      >
        <div className="mx-auto max-w-[1120px]">
          <h2
            id="about-cta"
            className="text-[30px] font-normal leading-tight tracking-[-0.04em] text-[#eef1f2] sm:text-[36px]"
          >
            Have a system worth building?
          </h2>
          <p className="mt-1 max-w-[560px] text-[13px] leading-[1.6] sm:!text-[13px]">
            Bring us the technical problem, product thesis, or infrastructure constraint. We&apos;ll start with the
            system.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/partnership"
              className="inline-flex h-[30px] items-center gap-1 rounded-[4px] bg-[#f1f3f4] px-3 text-[10px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:!text-[10px]"
            >
              Initiate Partnership <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              to="/engineering"
              className="inline-flex h-[30px] items-center gap-1 rounded-[4px] border border-[#29343a] px-3 text-[10px] font-semibold text-[#edf1f2] transition-colors hover:border-[#566872] hover:bg-[#121a1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:!text-[10px]"
            >
              Explore Engineering <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutMain
