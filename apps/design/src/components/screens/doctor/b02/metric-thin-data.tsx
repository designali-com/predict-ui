import { MetricHeadline } from "@workspace/ui/predict/app/metric-charts"

import { DoctorPage, MainAction, PageCard, PageHeading } from "./parts"

export const title = "Metric: thin data"

// Plot geometry from the frame: the usual band 45 to 95 down a 298 × 166 plot.
const PAST = [
  { x: 22, y: 59.2 },
  { x: 66, y: 80.8 },
  { x: 110, y: 52 },
  { x: 154, y: 66.4 },
  { x: 198, y: 80.8 },
  { x: 242, y: 59.2 },
]
const LATEST = { x: 98, y: 78 }
const DAYS = ["T", "F", "S", "S", "M", "T"]

// Figma 1270:43907: Anita D.'s resting heart rate with only a few nights: 58 bpm inside her usual so far, the week on the band, Apple Watch as the source, and Message Anita.
export default function MetricThinData() {
  return (
    <DoctorPage top={138}>
      <PageCard className="px-[30px]">
        <PageHeading title="Resting heart rate" lead="Anita D. Shares wearables with Mehta Health." />
        <MetricHeadline value="58" unit="bpm" when="Last night" />
        <p className="w-full text-base leading-[1.25] text-foreground">58 bpm is inside their usual range so far, 55 to 62.</p>
        <ThinWeekChart />
      </PageCard>
      <PageCard className="gap-5">
        <div className="flex w-full flex-col gap-1.5 leading-[1.25]">
          <h2 className="text-[15px] font-medium text-brand dark:text-primary">Apple Watch, used</h2>
          <p className="text-sm text-foreground">58 bpm last night, the only one worn. 21 of the last 28 nights.</p>
        </div>
        <MainAction>Message Anita</MainAction>
      </PageCard>
    </DoctorPage>
  )
}

/** The nights so far on the usual band, the latest drawn large. */
function ThinWeekChart() {
  return (
    <div
      role="img"
      aria-label="Six nights inside the usual range, 55 to 62. Last night 58."
      className="relative h-[166px] w-full shrink-0"
    >
      <span className="absolute top-[26px] left-1.5 text-xs leading-none text-subtle">Their usual so far</span>
      <span aria-hidden className="absolute top-[45px] left-0 h-[50px] w-[265px] rounded-[10px] bg-brand/10 dark:bg-primary/15" />
      {[45, 95].map((top) => (
        <span
          key={top}
          aria-hidden
          className="absolute left-1 w-[261px] -translate-y-1/2 border-t-[1.5px] border-dashed border-brand/50 dark:border-primary/50"
          style={{ top }}
        />
      ))}
      <span aria-hidden className="absolute top-[45px] left-[282px] -translate-y-1/2 text-[13px] leading-[1.25] font-medium text-foreground">
        62
      </span>
      <span aria-hidden className="absolute top-[95px] left-[282px] -translate-y-1/2 text-[13px] leading-[1.25] font-medium text-foreground">
        55
      </span>
      {PAST.map((dot, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute size-3 -translate-1/2 rounded-full bg-brand opacity-60 dark:bg-primary"
          style={{ left: dot.x, top: dot.y }}
        />
      ))}
      <span
        aria-hidden
        className="absolute size-4 -translate-1/2 rounded-full bg-brand dark:bg-primary"
        style={{ left: LATEST.x, top: LATEST.y }}
      />
      {DAYS.map((label, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute top-[148px] -translate-x-1/2 text-xs leading-[1.25] text-subtle"
          style={{ left: PAST[i]!.x }}
        >
          {label}
        </span>
      ))}
    </div>
  )
}
