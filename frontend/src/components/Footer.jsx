import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="relative z-10 mt-10 border-t border-line bg-paper/60 sm:mt-14">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-5 px-5 py-8 text-center sm:px-8 lg:flex-row lg:justify-between lg:px-12 lg:text-left">
        <div className="flex flex-col items-center gap-2 lg:flex-row lg:gap-5">
          <a href="#top" aria-label="Mosaix home" className="rounded-xl">
            <Logo size="sm" markClass="size-7" />
          </a>
          <p className="text-[13px] text-moss">Drop your data. See the mosaic.</p>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
          <nav aria-label="Footer" className="flex items-center gap-5 text-[13px] font-medium text-moss">
            <a href="#product" className="transition-colors hover:text-pine">
              Product
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-pine">
              How it works
            </a>
            <a href="mailto:hello@mosaix.io" className="transition-colors hover:text-pine">
              Contact
            </a>
          </nav>
          <span className="font-mono text-[11px] text-sage">© 2026 Mosaix</span>
        </div>
      </div>
    </footer>
  )
}
