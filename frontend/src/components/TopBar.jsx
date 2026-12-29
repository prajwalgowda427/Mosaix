import { useState } from 'react'
import Logo from './Logo.jsx'
import { MenuIcon, CloseIcon, ArrowUpRightIcon, SunIcon, MoonIcon } from './Icons.jsx'
import { useTheme } from '../hooks/useTheme.js'

// Templates / Pricing / Changelog pages arrive in later branches — placeholders for now.
const links = [
  { label: 'Product', href: '#product', active: true },
  { label: 'Templates', href: '#templates' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Changelog', href: '#changelog' },
]

export default function TopBar() {
  const [open, setOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a href="#top" aria-label="Mosaix home" className="shrink-0 rounded-xl">
          <Logo />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-line bg-surface/70 p-1 text-[13.5px] font-semibold text-chip backdrop-blur lg:flex"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={link.active ? 'page' : undefined}
              className={
                link.active
                  ? 'rounded-full bg-ink px-4 py-2 text-paper'
                  : 'rounded-full px-4 py-2 transition-colors hover:bg-surface-2 hover:text-pine'
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <a
            href="#signin"
            className="hidden text-sm font-semibold text-chip transition-colors hover:text-pine sm:inline"
          >
            Sign in
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="hidden size-10 shrink-0 items-center justify-center rounded-[11px] border border-line bg-surface/70 text-pine transition-colors hover:bg-surface-2 min-[380px]:inline-flex"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href="#open"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[11px] bg-evergreen px-3 text-sm font-semibold text-on-primary shadow-[0_12px_22px_-10px_rgba(4,120,87,0.7)] transition-colors hover:bg-evergreen-dark sm:px-4"
          >
            Open Mosaix
            <ArrowUpRightIcon className="size-4" />
          </a>
          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-[11px] border border-line bg-surface/70 text-pine lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-b border-line bg-paper/95 px-5 pb-5 pt-1 backdrop-blur-md sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col gap-1 text-[15px] font-semibold text-body">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={
                    link.active
                      ? 'block rounded-xl bg-ink px-4 py-3 text-paper'
                      : 'block rounded-xl px-4 py-3 transition-colors hover:bg-surface-2'
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-1 sm:hidden">
              <a
                href="#signin"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-evergreen"
              >
                Sign in
              </a>
            </li>
            <li className="mt-1 border-t border-line pt-2">
              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                onClick={toggleTheme}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors hover:bg-surface-2"
              >
                <span className="inline-flex items-center gap-2.5">
                  {isDark ? <MoonIcon /> : <SunIcon />}
                  Dark mode
                </span>
                <span
                  aria-hidden="true"
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                    isDark ? 'bg-evergreen' : 'bg-line'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 size-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform ${
                      isDark ? 'translate-x-[22px]' : 'translate-x-0.5'
                    }`}
                  />
                </span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
