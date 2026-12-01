import { CardHead, LEVEL_COLORS, LevelDot, StatsCard, TwinCard, TwinPage } from "./parts"

export const title = "Marker detail (Vitamin D)"

// Figma 915:10751: one marker, Vitamin D, within range. A stepped area chart
// with its tooltip (Low 55, Average 24, High 86 at the marked reading), and
// the same three values as dots in a card under it.

// Two stepped series up to the marked reading at x = 117, grey after it.
const UPPER = "M0 82 H12 V74 H28 V72 H44 V78 H62 V84 H80 V94 H98 V100 H117 V106"
const UPPER_AFTER = "M117 106 H150 V110 H190 V114 H240 V116 H300 V120 H381"
const LOWER = "M0 93 H14 V100 H30 V112 H46 V124 H62 V134 H80 V144 H96 V152 H117 V160"
const LOWER_AFTER = "M117 160 H150 V164 H190 V154 H210 V146 H232 V136 H252 V124 H274 V108 H300 V100 H340 V86 H381"

function VitaminDChart() {
  return (
    <div className="relative -mx-[30px] h-[243px] w-[381px] shrink-0">
      <svg viewBox="0 0 381 243" className="absolute inset-0 size-full" role="img" aria-label="Vitamin D over time: the marked reading is low 55, average 24, high 86.">
        <defs>
          <pattern id="vitd-dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.6" className="fill-brand/25 dark:fill-white/20" />
          </pattern>
        </defs>
        <path d={`${UPPER} V243 H0 Z`} fill="url(#vitd-dots)" />
        <line x1="117" y1="20" x2="117" y2="243" strokeDasharray="2 3" className="stroke-black/15 dark:stroke-white/20" />
        <path d={UPPER_AFTER} fill="none" strokeWidth="1" className="stroke-black/25 dark:stroke-white/30" />
        <path d={LOWER_AFTER} fill="none" strokeWidth="1" className="stroke-black/25 dark:stroke-white/30" />
        <path d={UPPER} fill="none" strokeWidth="1.25" stroke="#b6cc3a" />
        <path d={LOWER} fill="none" strokeWidth="1.25" stroke={LEVEL_COLORS.average} />
        <circle cx="117" cy="106" r="5" fill="#b6cc3a" fillOpacity="0.35" />
        <circle cx="117" cy="106" r="2.5" fill="#b6cc3a" />
        <circle cx="117" cy="160" r="5" fill={LEVEL_COLORS.average} fillOpacity="0.35" />
        <circle cx="117" cy="160" r="2.5" fill={LEVEL_COLORS.average} />
      </svg>
      <dl className="absolute top-[47px] left-[199px] flex w-32 flex-col gap-1.5 rounded-[8.4px] bg-background px-2.5 py-1.5 text-xs leading-3 shadow-[0_20px_12.5px_rgb(0_0_0/0.1),0_8px_5px_rgb(0_0_0/0.1)] dark:bg-neutral-800">
        {[
          { label: "Low", value: "55", color: LEVEL_COLORS.low },
          { label: "Average", value: "24", color: LEVEL_COLORS.average },
          { label: "High", value: "86", color: LEVEL_COLORS.high, strong: true },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-2">
            <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: row.color }} />
            <dt className={row.strong ? "flex-1 text-brand dark:text-primary" : "flex-1 text-subtle"}>{row.label}</dt>
            <dd className="font-mono font-medium text-brand tabular-nums dark:text-primary">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default function MarkerDetailVitaminD() {
  return (
    <TwinPage header="back" contentClassName="pt-10 gap-[18px]">
      <TwinCard className="h-[330px]">
        <CardHead title="Vitamin D" detail="Within range" open="Open Vitamin D" />
        <VitaminDChart />
      </TwinCard>
      <StatsCard>
        <LevelDot label="Low" value="55" color={LEVEL_COLORS.low} />
        <LevelDot label="Average" value="24" color={LEVEL_COLORS.average} />
        <LevelDot label="High" value="86" color={LEVEL_COLORS.high} />
      </StatsCard>
    </TwinPage>
  )
}
