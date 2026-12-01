import { GlassPanel, PanelHeading, TodayScreen } from "./parts"

export const title = "Resting heart rate chart"

// Figma 917:3815: a glass Resting heart rate card over Today: a stepped line
// over a hatched band with the Low 55 / Average 24 / High 86 tooltip, then a
// card of the same three values.

/** The three marks of the chart; each colour labels one series in both places. */
const MARKS = [
  { label: "Low", value: "55", color: "#ff7b00" },
  { label: "Average", value: "24", color: "#0051ff" },
  { label: "High", value: "86", color: "#ff0000" },
]

/** The stepped line, in the card's 381px width. */
const STEPS = "M0 204 H28 Q32 204 34 210 L38 222 Q40 227 46 227 H86 Q92 227 94 220 L96 205 Q98 199 104 199 H158 Q164 199 166 192 L170 176 Q172 170 178 170 H262 Q268 170 270 176 L274 216 Q276 222 282 222 H332 Q338 222 340 215 L342 199 Q344 193 350 193 H381"

function StepChart() {
  return (
    <svg viewBox="0 0 381 214" className="absolute top-[102px] left-0 h-[214px] w-[381px]" aria-hidden>
      <defs>
        <pattern id="rhr-hatch" width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={6} strokeWidth={1} className="stroke-foreground/15" />
        </pattern>
      </defs>
      <path d={`${STEPS} V214 H0 Z`} fill="url(#rhr-hatch)" />
      <path d={STEPS} fill="none" strokeWidth={1.5} strokeLinecap="round" className="stroke-foreground/70" />
    </svg>
  )
}

export default function RestingHeartRateChart() {
  return (
    <TodayScreen header="back" backdrop="fade">
      <GlassPanel className="top-[323px] left-[11px] h-[316px] w-[381px] overflow-hidden p-[30px]">
        <PanelHeading title="Resting heart rate" text="Choose when we nudge you." />
        <StepChart />
        <dl className="absolute top-[124px] left-[199px] z-10 grid w-[128px] gap-1.5 rounded-[8.4px] bg-background px-2.5 py-1.5 shadow-[0_20px_12.5px_rgb(0_0_0/0.1),0_8px_5px_rgb(0_0_0/0.1)]">
          {MARKS.map((mark) => (
            <div key={mark.label} className="flex items-center gap-2 text-xs leading-3">
              <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: mark.color }} />
              <dt className="flex-1 text-muted-foreground">{mark.label}</dt>
              <dd className="font-mono font-medium text-brand tabular-nums dark:text-primary">{mark.value}</dd>
            </div>
          ))}
        </dl>
      </GlassPanel>

      <GlassPanel className="top-[651px] left-[11px] w-[381px] p-[30px]">
        <dl className="flex w-full items-start justify-between">
          {MARKS.map((mark) => (
            <div key={mark.label} className="flex w-[88px] items-start gap-2">
              <span aria-hidden className="relative size-10 shrink-0">
                <span className="absolute inset-0 rounded-full opacity-30" style={{ backgroundColor: mark.color }} />
                <span className="absolute inset-[7px] rounded-full opacity-50" style={{ backgroundColor: mark.color }} />
                <span className="absolute inset-[14px] rounded-full" style={{ backgroundColor: mark.color }} />
              </span>
              <div className="flex h-10 flex-col justify-end gap-[3px]">
                <dt className="text-[10px] leading-2 text-foreground">{mark.label}</dt>
                <dd className="text-[21px] leading-6 text-foreground tabular-nums">{mark.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </GlassPanel>
    </TodayScreen>
  )
}
