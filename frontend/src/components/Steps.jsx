const steps = [
  {
    no: '1',
    title: 'Drop a file',
    text: 'CSV, XLSX or XLS — even messy ones',
  },
  {
    no: '2',
    title: 'Tweak in plain English',
    text: '“Show profit by month by region”',
  },
  {
    no: '3',
    title: 'Share one link',
    text: 'Live page, embed, PDF or PNG',
  },
]

export default function Steps() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-title"
      className="relative z-10 scroll-mt-24 px-5 pb-4 pt-10 sm:px-8 sm:pt-12"
    >
      <h2 id="steps-title" className="sr-only">
        How Mosaix works
      </h2>
      <ol className="mx-auto flex max-w-[1200px] flex-col items-start justify-center gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-4 lg:flex-nowrap lg:gap-0">
        {steps.map((step, index) => (
          <li key={step.no} className="flex items-center gap-0 sm:flex-1 lg:flex-none">
            <div className="flex items-center gap-3 px-0 sm:px-3 lg:px-5">
              <span className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[#cfdad1] bg-white font-mono text-[11px] font-bold text-evergreen">
                {step.no}
              </span>
              <span>
                <span className="block font-display text-[13px] font-bold text-pine">
                  {step.title}
                </span>
                <span className="mt-0.5 block text-[11.5px] text-moss">{step.text}</span>
              </span>
            </div>
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="dash-line-x hidden h-px w-10 shrink-0 sm:block lg:w-14"
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
