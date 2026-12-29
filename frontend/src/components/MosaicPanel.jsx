import { CheckIcon, InfoIcon, DotsIcon } from './Icons.jsx'

const bars = [
  { label: 'J', height: '42%', color: 'bg-evergreen' },
  { label: 'F', height: '54%', color: 'bg-evergreen' },
  { label: 'M', height: '48%', color: 'bg-honey' },
  { label: 'A', height: '66%', color: 'bg-evergreen' },
  { label: 'M', height: '76%', color: 'bg-evergreen' },
  { label: 'J', height: '92%', color: 'bg-coral' },
]

const ringSegments = [
  { key: 'series-1', color: 'var(--c-series-1)', dash: '80 163.4', offset: 0 },
  { key: 'series-2', color: 'var(--c-series-2)', dash: '44 163.4', offset: -80 },
  { key: 'series-3', color: 'var(--c-series-3)', dash: '24 163.4', offset: -124 },
]

const legends = [
  { label: 'North 31%', color: 'bg-evergreen' },
  { label: 'South 23%', color: 'bg-honey' },
  { label: 'West 18%', color: 'bg-coral' },
]

function Tile({ className = '', children }) {
  return (
    <div
      className={`relative flex min-w-0 flex-col rounded-[14px] bg-surface px-3.5 py-3 dark:bg-surface-2 ${className}`}
    >
      {children}
    </div>
  )
}

function TileHead({ children, dark = false }) {
  return (
    <div
      className={`flex items-center justify-between gap-2 text-[11px] font-medium ${
        dark ? 'text-[#9db0a7]' : 'text-moss'
      }`}
    >
      {children}
    </div>
  )
}

export default function MosaicPanel() {
  return (
    <div className="relative rounded-[20px] bg-panel p-3.5 shadow-[0_34px_60px_-30px_rgba(16,32,27,0.6),0_2px_5px_rgba(16,32,27,0.06)] transition-transform duration-500 dark:ring-1 dark:ring-line sm:p-4 lg:rotate-[0.9deg] lg:hover:rotate-0">
      <span className="absolute -top-3 right-5 z-10 inline-flex rotate-3 items-center gap-1 rounded-full bg-honey px-2.5 py-1 font-mono text-[10px] font-bold text-[#10201b] shadow-[0_10px_20px_-10px_rgba(16,32,27,0.5)]">
        <CheckIcon className="size-3" />
        Cleaned in 4s
      </span>

      <div className="grid h-full grid-cols-1 gap-2.5 sm:grid-cols-2 sm:grid-rows-[auto_1fr]">
        {/* Hero KPI tile */}
        <Tile className="overflow-hidden border border-white/[0.08] bg-linear-to-br from-pine-soft to-pine-deep px-4! py-4! text-cloud sm:row-span-2">
          <TileHead dark>
            Total Revenue
            <InfoIcon className="size-3.5 opacity-60" />
          </TileHead>

          <p className="mt-3 font-mono text-[30px] font-bold leading-none tracking-[-0.05em] sm:text-[38px]">
            ₹4.61 Cr
          </p>

          <p className="mt-2.5 flex items-center gap-1.5 text-[11px]">
            <span className="rounded-full bg-[#34d399]/[0.16] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#6ee7b7]">
              ▲ 12.4%
            </span>
            <span className="text-[10.5px] font-medium text-[#9db0a7]">vs prev</span>
          </p>

          <div className="mt-auto pt-5">
            <svg
              viewBox="0 0 250 106"
              preserveAspectRatio="none"
              className="h-[92px] w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="mosaicHeroArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#34d399" stopOpacity="0.38" />
                  <stop offset="1" stopColor="#34d399" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
                <line x1="0" y1="20" x2="250" y2="20" />
                <line x1="0" y1="52" x2="250" y2="52" />
                <line x1="0" y1="84" x2="250" y2="84" />
              </g>
              <path
                d="M0 90 C18 84 30 76 48 78 C68 80 80 66 100 62 C120 58 132 62 152 52 C172 42 184 40 204 32 C224 24 236 22 250 14 L250 102 L0 102 Z"
                fill="url(#mosaicHeroArea)"
              />
              <path
                d="M0 90 C18 84 30 76 48 78 C68 80 80 66 100 62 C120 58 132 62 152 52 C172 42 184 40 204 32 C224 24 236 22 250 14"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M0 96 C20 92 34 88 54 88 C76 88 90 80 112 78 C136 76 148 70 170 66 C192 62 214 54 250 46"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.9"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx="248" cy="14" r="4.2" fill="#34d399" stroke="#10201b" strokeWidth="2.2" />
            </svg>
            <div className="mt-1.5 flex items-center gap-3 font-mono text-[9px] text-[#9db0a7]">
              <span>
                <i className="mr-1 inline-block size-[7px] rounded-full bg-[#34d399]" />
                Revenue
              </span>
              <span>
                <i className="mr-1 inline-block size-[7px] rounded-full bg-[#fbbf24]" />
                Profit
              </span>
              <span className="ml-auto">Jan → Nov</span>
            </div>
          </div>
        </Tile>

        {/* Monthly bars */}
        <Tile>
          <TileHead>
            Revenue by month
            <DotsIcon className="size-3.5 text-mist" />
          </TileHead>
          <div className="mt-3 flex h-[70px] items-end gap-2 sm:h-[84px]" aria-hidden="true">
            {bars.map((bar, index) => (
              <i
                key={index}
                style={{ height: bar.height }}
                className={`block flex-1 rounded-t-[4px] ${bar.color}`}
              />
            ))}
          </div>
          <div
            className="mt-1 flex gap-2 text-center font-mono text-[8.5px] text-sage"
            aria-hidden="true"
          >
            {bars.map((bar, index) => (
              <span key={index} className="flex-1">
                {bar.label}
              </span>
            ))}
          </div>
        </Tile>

        {/* Region donut */}
        <Tile>
          <TileHead>
            Revenue by region
            <DotsIcon className="size-3.5 text-mist" />
          </TileHead>
          <div className="mt-2 flex flex-1 items-center gap-3">
            <svg
              viewBox="0 0 74 74"
              className="size-[68px] shrink-0 sm:size-[74px]"
              aria-label="Revenue share: North 31%, South 23%, West 18%"
            >
              <circle
                cx="37"
                cy="37"
                r="26"
                fill="none"
                stroke="var(--c-border-soft)"
                strokeWidth="11"
              />
              {ringSegments.map((segment) => (
                <circle
                  key={segment.key}
                  cx="37"
                  cy="37"
                  r="26"
                  fill="none"
                  stroke={segment.color}
                  strokeWidth="11"
                  strokeDasharray={segment.dash}
                  strokeDashoffset={segment.offset}
                  transform="rotate(-90 37 37)"
                />
              ))}
            </svg>
            <div className="min-w-0">
              <p className="font-display text-[12.5px] font-bold text-pine">North leads</p>
              <p className="mt-0.5 font-mono text-[10px] text-moss">₹1.42 Cr · 31%</p>
              <ul className="mt-1.5 space-y-1 text-[9.5px] text-moss">
                {legends.map((item) => (
                  <li key={item.label} className="flex items-center gap-1.5">
                    <i className={`inline-block size-1.5 rounded-[2px] ${item.color}`} />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Tile>
      </div>
    </div>
  )
}
