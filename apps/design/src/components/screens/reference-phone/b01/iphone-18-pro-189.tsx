import { ArrowUpRight } from "lucide-react"

import { GlassCard } from "@workspace/ui/components/liquid-glass"
import { cn } from "@workspace/ui/lib/utils"

import { AgeChip, TodayPage } from "./parts"

export const title = "iPhone 18 Pro - 189"

// Figma 903:368: Today at rest. The week on the ring, the glowing body with
// Muscle Age 34 and Twin Age 56, the Readiness glass card (slept 7 h 40m, a
// rising line) and, blurred under the dock, the next card: "Next up, Log your weight".

const POINTS = [
  [12, 66],
  [52, 39],
  [92, 34],
  [132, 28],
  [172, 5],
] as const

/** Sleep and HRV against the usual range: faint guide lines, the line and its dots. */
function ReadinessLine() {
  return (
    <svg aria-hidden width={174} height={81} viewBox="0 0 174 81" fill="none" className="shrink-0">
      {[20, 44, 68].map((y) => (
        <line key={y} x1={0} x2={162} y1={y} y2={y} stroke="white" strokeOpacity={0.3} />
      ))}
      <path
        d={`M${POINTS.map(([x, y]) => `${x} ${y}`).join(" L")}`}
        stroke="white"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {POINTS.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={3} fill="white" />
      ))}
    </svg>
  )
}

function BodyGlassCard({
  heading,
  line,
  label,
  value,
  extra,
  className,
}: {
  heading: string
  line: string
  label: string
  value: string
  extra?: string
  className?: string
}) {
  return (
    <GlassCard
      tint={0.3}
      className={cn(
        "absolute left-1/2 z-10 w-[311px] -translate-x-1/2 overflow-hidden rounded-[24px] bg-lavender/20 p-4 text-white!",
        className
      )}
    >
      <div className="relative z-20 flex flex-col">
        <div className="flex items-start justify-between">
          <div className="flex w-[201px] flex-col gap-1.5">
            <h2 className="text-sm leading-5 font-normal">{heading}</h2>
            <p className="text-xs leading-[14px]">{line}</p>
          </div>
          <button type="button" aria-label={`Open ${heading}`} className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60">
            <ArrowUpRight className="size-6" strokeWidth={1.25} />
          </button>
        </div>
        <div className="flex items-end gap-1.5">
          <p className="flex w-[90px] shrink-0 flex-col">
            <span className="text-sm leading-5">{label}</span>
            <span className="text-2xl leading-7 font-medium whitespace-nowrap">{value}</span>
            {extra ? <span className="text-xs leading-4">{extra}</span> : null}
          </p>
          <ReadinessLine />
        </div>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]"
      />
    </GlassCard>
  )
}

export default function IPhone18Pro189() {
  return (
    <TodayPage>
      <AgeChip label="Muscle Age" value="34" className="left-[244px] w-[135px]" style={{ top: 458 }} />
      <AgeChip label="Twin Age" value="56" className="left-[26px] w-[134px]" style={{ top: 539 }} />
      <BodyGlassCard
        heading="Readiness"
        line="Your sleep and HRV are close to your usual range."
        label="Slept"
        value="7 h 40m"
        className="top-[605px]"
      />
      <div aria-hidden className="pointer-events-none absolute top-[761px] left-1/2 w-[381px] -translate-x-1/2 blur-[5px]">
        <BodyGlassCard
          heading="Next up"
          line="Log your weight"
          label="Log"
          value="38%"
          extra="HRV 62 ms"
          className="relative top-0 w-[381px] rounded-[40px] p-6"
        />
      </div>
    </TodayPage>
  )
}
