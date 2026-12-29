const tone = {
  ok: 'bg-ok-soft text-ok-ink shadow-[inset_0_0_0_1px_var(--c-ok-ring)]',
  dirty: 'bg-dirty-soft text-dirty-ink shadow-[inset_0_0_0_1px_var(--c-dirty-ring)]',
}

// Each cell: [value, tone?] — mirrors the "messy export" in brand/website-mockup.png
const rows = [
  { n: 2, region: ['North', 'ok'], product: ['Wireless Mouse'], month: ['2026-01'], revenue: ['384000'] },
  { n: 3, region: ['north ', 'dirty'], product: ['Mech Keyboard'], month: ['Jan-26'], revenue: ['312500'] },
  { n: 4, region: ['South', 'ok'], product: ['Studio Headphones'], month: ['2026-01', 'dirty'], revenue: ['₹ 2,94,000', 'dirty'] },
  { n: 5, region: ['', 'dirty'], product: ['27" Monitor'], month: ['2026-02'], revenue: ['249000'] },
  { n: 6, region: ['SOUTH', 'dirty'], product: ['Wireless Mouse'], month: ['Feb-26'], revenue: ['301200'] },
  { n: 7, region: ['West', 'ok'], product: ['Mech Keyboard'], month: ['2026-02'], revenue: ['276800'] },
  { n: 8, region: ['NORTH', 'dirty'], product: ['Mech Keyboard'], month: ['26/02/2026', 'dirty'], revenue: ['298400'] },
  { n: 9, region: ['North', 'ok'], product: ['Webcam Pro'], month: ['2026-03'], revenue: ['—', 'muted'] },
  { n: 10, region: ['East', 'ok'], product: ['Studio Headphones'], month: ['2026-03'], revenue: ['214000'] },
]

function Cell({ cell, numeric = false }) {
  const [value, flag] = cell
  const classes = flag === 'muted' ? 'text-mist' : flag ? tone[flag] : 'text-body'
  return (
    <td
      className={`whitespace-nowrap border-b border-r border-line-soft px-2.5 py-[7px] text-[11px] last:border-r-0 ${
        numeric ? 'font-mono font-semibold text-pine' : ''
      } ${classes} ${numeric && flag === 'muted' ? 'font-normal! text-mist!' : ''}`}
    >
      {value}
    </td>
  )
}

export default function SpreadsheetSheet() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_34px_60px_-34px_rgba(16,32,27,0.32),0_2px_5px_rgba(16,32,27,0.04)] transition-transform duration-500 lg:-rotate-[1.1deg] lg:hover:rotate-0">
      <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-line bg-cream px-3.5">
        <span className="grid size-[26px] place-items-center rounded-[7px] bg-mint font-mono text-[9.5px] font-bold text-evergreen">
          XLS
        </span>
        <span className="truncate font-mono text-[11.5px] font-semibold text-pine">
          sales_2026.xlsx
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-warn-line bg-warn-soft px-2 py-0.5 font-mono text-[9.5px] font-semibold text-warn-ink">
          RAW · 4 issues found
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left">
          <caption className="sr-only">
            Preview of a messy sales spreadsheet: inconsistent region spellings, mixed date
            formats, a blank region and a currency value stored as text.
          </caption>
          <colgroup>
            <col className="w-[38px]" />
            <col className="w-[19%]" />
            <col className="w-[27%]" />
            <col className="w-[21%]" />
            <col className="w-[22%]" />
          </colgroup>
          <thead>
            <tr>
              <th className="border-b border-r border-line-soft bg-surface-3 p-0" />
              {['A', 'B', 'C', 'D'].map((letter) => (
                <th
                  key={letter}
                  scope="col"
                  className="border-b border-r border-line-soft bg-surface-3 px-2.5 py-1.5 text-center font-mono text-[9px] font-semibold text-sage last:border-r-0"
                >
                  {letter}
                </th>
              ))}
            </tr>
            <tr>
              <td className="border-b border-r border-line-soft bg-surface-3 px-2.5 py-1.5 text-center font-mono text-[9px] text-sage">
                1
              </td>
              {['region', 'product', 'month', 'revenue'].map((name) => (
                <th
                  key={name}
                  scope="col"
                  className="border-b border-r border-line-soft bg-cream px-2.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-moss last:border-r-0"
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.n}>
                <td className="border-b border-r border-line-soft bg-surface-3 px-2.5 py-[7px] text-center font-mono text-[9px] text-sage">
                  {row.n}
                </td>
                <Cell cell={row.region} />
                <Cell cell={row.product} />
                <Cell cell={row.month} />
                <Cell cell={row.revenue} numeric />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex h-9 shrink-0 items-center gap-1.5 border-t border-line bg-cream px-3.5 text-[11px] text-moss">
        <span className="size-1.5 shrink-0 rounded-full bg-honey" aria-hidden="true" />
        <span className="truncate">
          <strong className="font-semibold text-body">Mosaix noticed:</strong> 1 blank region · 3
          region spellings · mixed dates · currency text
        </span>
      </div>
    </div>
  )
}
