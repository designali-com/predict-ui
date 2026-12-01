import { Check } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TodayPage, TopCard, TopCardHeader } from "./parts"

export const title = "Your usual is ready"

// Figma 1111:13878: Today once enough nights are in to know your usual: last night's
// resting heart rate (58 bpm) inside the usual range so far, 55 to 62, with the nights plotted.

/** Nights so far, oldest first; the last is last night. */
const nights = [60, 56, 60, 57, 59, 57, 58]
const LOW = 55
const HIGH = 62

function UsualSoFar() {
  // The band's dashed edges sit at 8px and 50px of the 58px plot.
  const y = (v: number) => 8 + ((HIGH - v) / (HIGH - LOW)) * 42
  return (
    <div
      role="img"
      aria-label={`Your usual so far: ${nights.join(", ")} bpm. Usual ${LOW} to ${HIGH}.`}
      className="flex w-full flex-col gap-1.5"
    >
      <p className="px-1.5 text-xs leading-none text-subtle">Your usual so far</p>
      <div className="relative h-[58px] w-full">
        <span className="absolute inset-x-0 top-1 bottom-1 rounded-[6px] bg-brand/10 dark:bg-primary/15" />
        <span className="absolute inset-x-0 top-0 border-t-[1.5px] border-dashed border-brand/50 dark:border-primary/50" />
        <span className="absolute inset-x-0 bottom-0 border-t-[1.5px] border-dashed border-brand/50 dark:border-primary/50" />
        {nights.map((v, i) => {
          const last = i === nights.length - 1
          return (
            <span
              key={i}
              aria-hidden
              className={cn(
                "absolute -translate-1/2 rounded-full bg-brand dark:bg-primary",
                last ? "size-4" : "size-3 opacity-70"
              )}
              style={{ left: `${7 + i * 14.3}%`, top: y(v) }}
            />
          )
        })}
      </div>
    </div>
  )
}

export default function YourUsualIsReady() {
  return (
    <TodayPage bodyTop={560} chips={null}>
      <TopCard>
        <TopCardHeader icon={<Check strokeWidth={2} />}>Your usual range so far</TopCardHeader>
        <PredictButton size="md" block>
          See your usual
        </PredictButton>
        <div className="flex w-full items-baseline justify-between">
          <p className="flex items-baseline gap-2.5">
            <span className="text-[52px] leading-none tabular-nums">58</span>
            <span className="text-lg text-subtle">bpm</span>
          </p>
          <p className="text-sm text-subtle">Last night</p>
        </div>
        <p className="w-full text-[15px] leading-[1.35]">58 bpm is inside your usual range so far, 55 to 62.</p>
        <UsualSoFar />
      </TopCard>
    </TodayPage>
  )
}
