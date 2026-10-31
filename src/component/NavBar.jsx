import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import fireswitchLogo from '../assets/images/Fireswitch Logo 2 (1).png'

// Add a page by changing its `to` value (for example, `/products`).
// Hash links deliberately point home so they also work from other pages.
const navigation = [
  { label: 'Products', to: '/products' },
  { label: 'Engineering', to: '/engineering' },
  { label: 'Architecture', to: '/architecture' },
  { label: 'Company', to: '/#company', section: true },
]

const navLinkClassName = ({ isActive }) =>
  `primary-nav-link focus-visible:outline-none${
    isActive ? ' primary-nav-link--active text-[#e8edf0]' : ''
  }`

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="tech-navigation sticky top-0 z-50 border-b border-[#1b2228] bg-[#070a0d] text-[#9aa4ad]">
      <nav
        className="flex min-h-14 w-full items-center justify-between px-3 sm:min-h-16 sm:px-10 lg:px-24"
        aria-label="Primary navigation"
      >
        <Link to="/" className="shrink-0" aria-label="FireSwitch home">
          <img
            src={fireswitchLogo}
            alt="FireSwitch"
            className="h-auto w-[112px] max-w-[42vw] sm:w-[128px]"
          />
        </Link>

        <div className="primary-nav-links hidden items-center gap-7 text-[9px] font-medium lg:flex">
          {navigation.map(({ label, to, section }) => (
            section ? (
              <Link key={label} to={to} className="primary-nav-link focus-visible:outline-none">
                {label}
              </Link>
            ) : (
              <NavLink key={label} to={to} className={navLinkClassName}>
                {label}
              </NavLink>
            )
          ))}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <kbd className="rounded border border-[#242d35] px-2 py-1 font-mono text-[7px] text-[#7d8992]">
            Cmd/Ctrl+K
          </kbd>
          <Link
            to="/partnership"
            className="inline-flex items-center gap-1 rounded-[4px] bg-[#f3f5f6] px-2.5 py-2 text-[7px] font-semibold text-[#11161a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Initiate Partnership <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#242d35] text-[#d7dde1] transition-colors hover:border-[#51616a] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#62cbed]"
            aria-label="Search"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2">
              <circle cx="10.5" cy="10.5" r="5.5" />
              <path d="m15 15 4 4" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            className="inline-flex h-8 items-center gap-1.5 rounded border border-[#242d35] px-2 text-[10px] text-[#d7dde1] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="text-xs leading-none" aria-hidden="true">{menuOpen ? 'x' : '+'}</span>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-[#1b2228] bg-[#070a0d] px-3 py-4 lg:hidden">
          <div className="text-xs sm:px-5">
            <div className="border-b border-[#1b2228] py-1">
              {navigation.map(({ label, to, section }) => (
                section ? (
                  <Link
                    key={label}
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                ) : (
                  <NavLink
                    key={label}
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) => `block py-3 transition-colors hover:text-white${isActive ? ' text-white' : ''}`}
                  >
                    {label}
                  </NavLink>
                )
              ))}
            </div>
            <Link
              to="/partnership"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex w-full items-center justify-between border-b border-[#1b2228] py-3 text-xs text-[#d9dfe2]"
            >
              Initiate Partnership <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default NavBar
