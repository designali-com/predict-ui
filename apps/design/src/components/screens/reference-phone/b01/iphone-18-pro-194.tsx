import { GlassSurfaceCard } from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { AgeChip, TodayPage } from "./parts"

export const title = "iPhone 18 Pro - 194"

// Figma 903:1784: Today with a day open. Wednesday is the violet disc on the
// ring; the day card "Wednesday, 27 December, 2026" shows the day score 25/100
// and what was planned (Walk 40 Min, Snack Roasted Chana, Walk 40 Min), with
// the days before and after peeking at the sides and the body lowered.

const C = 81
const round = (n: number) => Math.round(n * 1000) / 1000
function at(r: number, deg: number) {
  const a = (deg * Math.PI) / 180
  return { x: round(C + r * Math.sin(a)), y: round(C - r * Math.cos(a)) }
}
function arc(start: number, end: number, r: number) {
  const a = at(r, start)
  const b = at(r, end)
  const large = end - start > 180 ? 1 : 0
  return `M${a.x} ${a.y} A${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`
}
/** Twelve dashes round the dial; the top seven are filled. */
const DASHES = Array.from({ length: 12 }, (_, i) => i * 30)

/** The day score: dashes outside, a thick violet half ring, the number in a lavender disc. */
function DayScoreDial({ value }: { value: number }) {
  return (
    <div role="img" aria-label={`Day score ${value} out of 100`} className="relative size-[162px]">
      <svg aria-hidden width={162} height={162} viewBox="0 0 162 162" fill="none">
        {DASHES.map((deg) => {
          const filled = deg <= 90 || deg >= 270
          return (
            <path
              key={deg}
              d={arc(deg - 8, deg + 8, 76)}
              strokeWidth={9}
              strokeLinecap="round"
              className={filled ? "stroke-brand dark:stroke-primary" : "stroke-lavender dark:stroke-white/15"}
            />
          )
        })}
        <path d={arc(90, 270, 54)} strokeWidth={16} strokeLinecap="round" className="stroke-lavender dark:stroke-white/15" />
        <path d={arc(-90, 90, 54)} strokeWidth={16} strokeLinecap="round" className="stroke-brand dark:stroke-primary" />
        <circle cx={C} cy={C} r={44} className="fill-lavender dark:fill-white/10" />
      </svg>
      <p className="absolute inset-0 flex flex-col items-center justify-center text-brand dark:text-primary">
        <span className="text-[34px] leading-none tabular-nums">{value}</span>
        <span className="text-xs leading-none">/100</span>
      </p>
    </div>
  )
}

const PLAN = [
  { kind: "Walk", what: "40 Min" },
  { kind: "Snack", what: "Roasted Chana" },
  { kind: "Walk", what: "40 Min" },
]

function DayCard({
  date,
  value,
  className,
  peek,
}: {
  date: string
  value: number
  className?: string
  /** A neighbouring day, partly off screen. */
  peek?: boolean
}) {
  return (
    <GlassSurfaceCard
      aria-hidden={peek || undefined}
      className={cn("absolute z-10 w-[262px] items-center gap-5 overflow-hidden rounded-[32px] px-10 py-7", className)}
    >
      <p className="text-sm leading-5 whitespace-nowrap">{date}</p>
      <DayScoreDial value={value} />
      <ul className="mt-6 grid w-full grid-cols-3 gap-3 text-xs leading-[1.25]">
        {PLAN.map((item, index) => (
          <li key={index} className="flex flex-col gap-0.5">
            <span>{item.kind}</span>
            <span className="text-sm font-medium">{item.what}</span>
          </li>
        ))}
      </ul>
    </GlassSurfaceCard>
  )
}

export default function IPhone18Pro194() {
  return (
    <TodayPage expanded bodyTop={610}>
      <DayCard peek date="Tuesday, 26 December, 2026" value={31} className="top-[320px] left-[-216px] h-[295px] opacity-90" />
      <DayCard peek date="Thursday, 28 December, 2026" value={0} className="top-[320px] left-[356px] h-[295px] opacity-90" />
      <DayCard date="Wednesday, 27 December, 2026" value={25} className="top-[243px] left-[70px] h-[337px]" />
      <AgeChip label="Muscle Age" value="34" className="left-[209px] w-[135px]" style={{ top: 644 }} />
      <AgeChip label="Twin Age" value="56" className="left-[53px] w-[134px]" style={{ top: 715 }} />
    </TodayPage>
  )
}
