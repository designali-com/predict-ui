import { CardHead, CardStack, GlowCard, PhonePage, WeekDial } from "./parts"

export const title = "iPhone 18 Pro - 204"

// Figma 903:1582: Resting heart rate under the week dial: a stepped line over
// a hatched band with the Low 55 / Average 24 / High 86 tooltip, and the same
// three readings in a card below.
const STATS = [
  { label: "Low", value: "55", color: "#ff7b00" },
  { label: "Average", value: "24", color: "#0051ff" },
  { label: "High", value: "86", color: "#ff0000" },
] as const

export default function IPhone18Pro204() {
  return (
    <PhonePage dock="today">
      <WeekDial />
      <CardStack top={323}>
        <GlowCard className="h-[316px] p-[30px]">
          <CardHead title="Resting heart rate" description="Choose when we nudge you." small />
          <StepChart />
          <dl className="absolute top-[120px] left-[190px] z-10 flex w-32 flex-col gap-1.5 rounded-[8.4px] bg-background px-2.5 py-1.5 text-xs leading-3 shadow-[0_20px_12.5px_rgb(0_0_0/0.1),0_8px_5px_rgb(0_0_0/0.1)] dark:bg-neutral-900">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: stat.color }} />
                <dt className="flex-1 text-subtle">{stat.label}</dt>
                <dd className="font-mono font-medium text-brand tabular-nums dark:text-primary">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </GlowCard>
        <GlowCard className="p-[30px]">
          <dl className="flex items-start justify-between">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex w-[88px] items-start gap-2">
                <span aria-hidden="true" className="relative size-10 shrink-0">
                  <span className="absolute inset-0 rounded-full opacity-30" style={{ backgroundColor: stat.color }} />
                  <span className="absolute inset-[7px] rounded-full opacity-50" style={{ backgroundColor: stat.color }} />
                  <span className="absolute inset-[14px] rounded-full" style={{ backgroundColor: stat.color }} />
                </span>
                <div className="flex h-10 flex-col justify-end gap-[3px]">
                  <dt className="text-[10px] leading-2 text-foreground">{stat.label}</dt>
                  <dd className="text-[21px] leading-6 text-foreground tabular-nums">{stat.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </GlowCard>
      </CardStack>
    </PhonePage>
  )
}

/** The stepped line, its dashed shadow and the hatched band under it. */
function StepChart() {
  const line = "M0 85 H25 L40 107 H95 L105 77 H170 L178 50 H265 L275 102 H290 L300 98 H370 L376 72 H381"
  const shadow = "M0 107 H25 L40 129 H95 L105 99 H170 L178 72 H265 L275 124 H290 L300 120 H370 L376 94 H381"
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 381 196"
      width={381}
      height={196}
      className="absolute top-[120px] left-0 text-foreground"
      fill="none"
    >
      <defs>
        <pattern id="b04-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
        </pattern>
      </defs>
      {[30, 80, 130, 175].map((y) => (
        <line key={y} x1="0" x2="381" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="3 3" />
      ))}
      <path d={`${shadow} V196 H0 Z`} fill="url(#b04-hatch)" />
      <path d={shadow} stroke="currentColor" strokeOpacity="0.3" strokeDasharray="4 3" />
      <path d={line} stroke="currentColor" strokeOpacity="0.8" strokeLinejoin="round" />
    </svg>
  )
}
