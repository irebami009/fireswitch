import fireswitchLogo from '../assets/images/Fireswitch Logo 2.png'
import fireswitchWordmark from '../assets/images/Fireswitch Logo 2 (3).png'

const socials = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3 fill-current">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.95c0-.9.25-1.52 1.55-1.52h1.65V3.65a22.24 22.24 0 0 0-2.4-.12c-2.37 0-4 1.45-4 4.1V9.9H7.6V13h2.7v8h3.2Z" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com/fireswitchtech',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3 fill-current">
        <path d="M18.9 3H22l-6.78 7.75L23.2 21h-6.25l-4.9-6.4L6.45 21H3.34l7.25-8.28L2.94 3h6.4l4.43 5.86L18.9 3Zm-1.1 16h1.72L8.4 4.9H6.55L17.8 19Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/fireswitchtech',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.6" cy="6.7" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/fireswitchtech',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3 fill-current">
        <path d="M6.2 8.3A1.8 1.8 0 1 0 6.2 4.7a1.8 1.8 0 0 0 0 3.6ZM4.65 9.7h3.1V19h-3.1V9.7ZM9.7 9.7h2.97v1.27h.04c.42-.78 1.42-1.6 2.93-1.6 3.13 0 3.71 2.06 3.71 4.75V19h-3.1v-4.32c0-1.03-.02-2.36-1.44-2.36-1.45 0-1.67 1.12-1.67 2.29V19H9.7V9.7Z" />
      </svg>
    ),
  },
]

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-[#1a2024] bg-[#080a0b] text-[#7e888f] lg:h-[412px]">
      <div className="mx-auto h-full max-w-[1440px] px-6 py-12 sm:px-10 sm:py-14 lg:px-24 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.12fr_1fr_1fr_1fr] lg:gap-14">
          <div>
            <a href="#top" className="inline-block" aria-label="FireSwitch home">
              <img
                src={fireswitchLogo}
                alt="FireSwitch"
                className="w-[156px]"
              />
            </a>

            <div className="mt-4 flex gap-2" aria-label="Social media links">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[#161a1d] text-[#8a949a] transition-colors hover:bg-[#242a2e] hover:text-[#f2f4f5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-[11px] leading-[1.7] sm:grid-cols-3 lg:col-span-3 lg:contents">
            <div>
              <p className="mb-1 text-[#9aa3a9]">Products</p>
              <div className="flex flex-wrap gap-x-1.5">
                {['ReniMail', 'WatchDog', 'ReniTrust', 'Zofu', 'ValSafe'].map((product) => (
                  <a key={product} href="#products" className="transition-colors hover:text-white">{product}</a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1 text-[#9aa3a9]">Company</p>
              <div className="flex flex-wrap gap-x-1.5">
                {['Engineering', 'Architecture', 'Ventures'].map((company) => (
                  <a key={company} href={`#${company.toLowerCase()}`} className="transition-colors hover:text-white">{company}</a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1 text-[#9aa3a9]">Engage</p>
              <a href="#partnership" className="inline-flex items-center gap-1 text-[#a2abb1] transition-colors hover:text-white">
                Initiate Partnership <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>

        <p className="mt-12 text-center font-mono text-[9px] uppercase tracking-[-0.03em] text-[#5c656b] sm:mt-14 lg:mt-20">
          AI-native systems engineering &bull; venture building for serious technology.
        </p>

      </div>

      <div className="mt-12 h-[72px] overflow-hidden sm:mt-14 sm:h-[96px] lg:absolute lg:inset-x-0 lg:top-[274px] lg:mt-0 lg:h-auto" aria-hidden="true">
        <img src={fireswitchWordmark} alt="" className="mx-auto block w-[85%] max-w-none" />
      </div>
    </footer>
  )
}

export default Footer
