import SpreadsheetSheet from './SpreadsheetSheet.jsx'
import MosaicPanel from './MosaicPanel.jsx'
import { SparkleIcon } from './Icons.jsx'

function ReadingRail() {
  return (
    <div
      className="flex items-center justify-center gap-2.5 py-1 lg:flex-col lg:gap-2.5"
      aria-hidden="true"
    >
      <SparkleIcon className="size-4 shrink-0 text-honey" />
      <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-evergreen">
        Reading
      </span>
      <span className="relative h-px w-12 bg-[repeating-linear-gradient(90deg,#b9c9c1_0_6px,transparent_6px_11px)] sm:w-16 lg:h-0.5 lg:w-full">
        <span className="absolute -right-0.5 -top-[4px] hidden border-y-[5px] border-l-[7px] border-y-transparent border-l-evergreen lg:block" />
      </span>
      <span className="whitespace-nowrap font-mono text-[9.5px] text-sage">11,200 rows</span>
      <span className="whitespace-nowrap font-mono text-[9.5px] text-sage">cleaned in 4s</span>
    </div>
  )
}

export default function BeforeAfter() {
  return (
    <section
      id="product"
      aria-labelledby="product-title"
      className="relative z-10 scroll-mt-24 px-5 pb-4 pt-10 sm:px-8 sm:pt-12 lg:pt-14"
    >
      <h2 id="product-title" className="sr-only">
        From messy spreadsheet to clean dashboard
      </h2>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-5 lg:grid-cols-[1fr_92px_1.12fr] lg:gap-0">
        <SpreadsheetSheet />
        <ReadingRail />
        <MosaicPanel />
      </div>
    </section>
  )
}
