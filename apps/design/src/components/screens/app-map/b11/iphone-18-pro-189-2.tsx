import { ArrowUpRight } from "lucide-react"

import { VioletBackdrop } from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { Screen } from "../../screen"
import { AgeChip, BodyCard, TodayDock, TodayHero } from "../../today/b01/parts"

export const title = "iPhone 18 Pro - 189"

// Figma 917:1745: Today at rest. The week on the ring with Wednesday, the
// glowing body with Muscle Age 34 and Twin Age 56, the Readiness card (sleep and
// HRV close to your usual range, slept 7 h 40m, a rising line), the blurred
// "Next up: Log your weight" card sliding under the dock, and the dock.

/** Five nights, rising, on three faint guides. */
function ReadinessLine({ className }: { className?: string }) {
  const points: [number, number][] = [
    [8, 70],
    [48, 40],
    [88, 38],
    [128, 34],
    [166, 10],
  ]
  const d = points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")
  return (
    <svg viewBox="0 0 174 81" className={cn("h-[81px] w-[174px] shrink-0", className)} aria-hidden>
      {[20, 46, 72].map((y) => (
        <line key={y} x1="0" x2="174" y1={y} y2={y} stroke="white" strokeOpacity="0.25" />
      ))}
      <path d={d} fill="none" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      {points.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill="white" />
      ))}
    </svg>
  )
}

function SummaryCard({
  heading,
  line,
  label,
  value,
  detail,
  className,
  ...props
}: Omit<React.ComponentProps<typeof BodyCard>, "children"> & {
  heading: string
  line: string
  label: string
  value: string
  detail?: string
}) {
  return (
    <BodyCard className={cn("gap-0", className)} {...props}>
      <div className="flex w-full items-start justify-between">
        <div className="flex w-[201px] flex-col gap-1.5">
          <p className="text-sm leading-6">{heading}</p>
          <p className="text-xs leading-[14px]">{line}</p>
        </div>
        <button
          type="button"
          aria-label={`Open ${heading.toLowerCase()}`}
          className="-m-2 flex size-10 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <ArrowUpRight className="size-6" strokeWidth={1.5} />
        </button>
      </div>
      <div className="flex w-full items-end gap-1.5">
        <div className="flex w-[90px] shrink-0 flex-col">
          <p className="text-sm leading-5">{label}</p>
          <p className="text-2xl leading-7 font-medium whitespace-nowrap">{value}</p>
          {detail ? <p className="text-xs leading-4">{detail}</p> : null}
        </div>
        <ReadinessLine />
      </div>
    </BodyCard>
  )
}

export default function IPhone18Pro189() {
  return (
    <Screen>
      <VioletBackdrop />
      <TodayHero />
      <AgeChip label="Muscle Age" value="34" className="top-[458px] left-[244px] w-[135px]" />
      <AgeChip label="Twin Age" value="56" className="top-[539px] left-[26px] w-[134px]" />
      <SummaryCard
        heading="Readiness"
        line="Your sleep and HRV are close to your usual range."
        label="Slept"
        value="7 h 40m"
        className="top-[605px] left-[46px] w-[311px] rounded-[24px] p-4"
      />
      <SummaryCard
        aria-hidden
        inert
        heading="Next up"
        line="Log your weight"
        label="Log"
        value="38%"
        detail="HRV 62 ms"
        className="top-[761px] left-[11px] w-[381px] p-6 blur-[5px]"
      />
      <TodayDock />
    </Screen>
  )
}
