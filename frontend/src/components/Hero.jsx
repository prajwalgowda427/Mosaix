import { useRef, useState } from 'react'
import { UploadIcon, ArrowRightIcon } from './Icons.jsx'

const ACCEPT = '.csv,.xlsx,.xls'

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function Hero() {
  const [file, setFile] = useState(null)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  const openPicker = () => inputRef.current?.click()

  const pickFile = (picked) => {
    if (picked) setFile(picked)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setDragging(false)
    pickFile(event.dataTransfer?.files?.[0])
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    if (!dragging) setDragging(true)
  }

  return (
    <section aria-labelledby="hero-title" className="px-5 pb-2 pt-8 text-center sm:px-8 sm:pt-12">
      <div className="animate-rise">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-evergreen sm:text-[11.5px]">
          Spreadsheet in, dashboard out
        </p>
      </div>

      <h1
        id="hero-title"
        className="animate-rise mx-auto mt-3.5 max-w-[900px] font-display text-[clamp(2.5rem,7vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.05em] text-pine [animation-delay:60ms]"
      >
        Drop your data.
        <br />
        <span className="relative inline-block">
          See the mosaic.
          <svg
            aria-hidden="true"
            viewBox="0 0 420 16"
            preserveAspectRatio="none"
            className="absolute -bottom-[0.16em] left-[0.02em] h-[0.22em] w-full"
          >
            <path
              d="M4 10 C 70 3, 130 14, 200 8 S 330 3, 416 9"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h1>

      <p className="animate-rise mx-auto mt-6 max-w-[640px] text-[16.5px] leading-[1.55] text-moss sm:mt-7 sm:text-[17.5px] [animation-delay:120ms]">
        Upload a CSV or Excel file. Mosaix reads the columns, picks the charts and hands you a{' '}
        <strong className="font-semibold text-body">clean, editable dashboard</strong> — ready to
        share in 60 seconds.
      </p>

      {/* Drop zone is the primary CTA (no backend yet: selecting a file only previews its name) */}
      <div
        className={`animate-rise relative mx-auto mt-6 flex w-full max-w-[660px] flex-col gap-2.5 rounded-[18px] border-[1.5px] bg-white p-2.5 text-left shadow-[0_24px_50px_-26px_rgba(16,32,27,0.35),0_2px_4px_rgba(16,32,27,0.04)] transition-all duration-200 sm:mt-7 sm:flex-row sm:items-center sm:gap-3 sm:py-2 sm:pl-5 sm:pr-2 [animation-delay:180ms] ${
          dragging
            ? 'border-evergreen ring-4 ring-evergreen/15'
            : 'border-line hover:border-[#c3d4c8]'
        }`}
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false)
        }}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          id="spreadsheet-file"
          type="file"
          accept={ACCEPT}
          className="sr-only"
          onChange={(event) => pickFile(event.target.files?.[0])}
        />

        <button
          type="button"
          onClick={openPicker}
          className="flex flex-1 items-center gap-3 rounded-xl text-left"
          aria-label={file ? `Selected file ${file.name}. Choose another file` : 'Choose a spreadsheet file'}
        >
          <span className="grid size-[38px] shrink-0 place-items-center rounded-[11px] border-[1.5px] border-dashed border-[#6ee7b7] bg-mint text-evergreen">
            <UploadIcon className="size-[18px]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[14.5px] font-semibold text-pine">
              {file ? (
                <>
                  {file.name} <span className="font-medium text-sage">— selected</span>
                </>
              ) : (
                <>
                  Drop <span className="text-evergreen">sales_2026.xlsx</span> here{' '}
                  <span className="font-medium text-sage">— or browse</span>
                </>
              )}
            </span>
            <span className="mt-0.5 block font-mono text-[11.5px] text-sage">
              {file
                ? `${formatBytes(file.size)} · preview only — the dashboard builder is coming soon`
                : '.csv · .xlsx · .xls · up to 50 MB · stays private'}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={openPicker}
          className="inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-[13px] bg-evergreen px-5 text-[14.5px] font-semibold text-white shadow-[0_16px_28px_-14px_rgba(4,120,87,0.75)] transition-colors hover:bg-evergreen-dark sm:w-auto"
        >
          {file ? 'Change file' : 'Build my dashboard'}
          <ArrowRightIcon className="size-4" />
        </button>
      </div>

      <ul className="animate-rise mt-3.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[12.5px] text-sage [animation-delay:240ms]">
        <li>
          <strong className="font-semibold text-[#4a5a52]">No setup</strong> or modeling
        </li>
        <li>
          <strong className="font-semibold text-[#4a5a52]">No SQL</strong> needed
        </li>
        <li>
          <strong className="font-semibold text-[#4a5a52]">Free</strong> while in beta
        </li>
      </ul>
    </section>
  )
}
