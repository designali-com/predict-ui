import { cn } from "@workspace/ui/lib/utils"
import { ScoreRing } from "@workspace/ui/predict/health/daily-score-card"

import { TopCard, TopCardTitleRow } from "../b02/parts"
import { TodayPage } from "./parts"

export const title = "Early score"

// Figma 1205:5955: the Daily score card open over Today: an early 80 out of 100,
// set against only 6 nights, and the ladder of what each night earns.

const LADDER: { night: number; text: string; earned: boolean }[] = [
  { night: 1, text: "Last night’s value, its date and the watch", earned: true },
  { night: 3, text: "Your nights so far, as a plain spread", earned: true },
  { night: 5, text: "The first early number, marked Early, one tap from Today", earned: true },
  { night: 7, text: "Which of the five measures sat outside your nights so far. Never why", earned: false },
  { night: 10, text: "A first pattern, only if there is one. If not, it says so", earned: false },
]

export default function EarlyScore() {
  return (
    <TodayPage bodyTop={458} briefTop={702} bottom="fade">
      <TopCard>
        <TopCardTitleRow>Daily score</TopCardTitleRow>
        <div className="flex w-full items-center gap-4">
          <ScoreRing
            value={80}
            size={104}
            className="[&_circle:last-of-type]:stroke-brand dark:[&_circle:last-of-type]:stroke-primary"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1 leading-[1.25]">
            <p className="text-[17px] font-medium">80 out of 100, Early</p>
            <p className="text-sm text-subtle">
              Set against your 6 nights so far, which is too few to be your usual. It can still move.
            </p>
            <p className="text-xs text-subtle">A wellness score, not a diagnosis.</p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2.5 rounded-[19px] bg-lavender px-[18px] py-4 dark:bg-white/10">
          <p className="text-[17px] leading-[1.25] font-medium">Each night earns a fact</p>
          <ol className="flex flex-col gap-2.5">
            {LADDER.map((step) => (
              <li key={step.night} className="flex items-center gap-3">
                <span
                  aria-label={`Night ${step.night}${step.earned ? ", earned" : ", to come"}`}
                  className={cn(
                    "flex size-[34px] shrink-0 items-center justify-center rounded-full text-[13px] leading-none font-medium",
                    step.earned
                      ? "bg-brand text-white"
                      : "border-[1.5px] border-dashed border-brand text-brand dark:border-primary dark:text-primary"
                  )}
                >
                  {step.night}
                </span>
                <span className="min-w-0 flex-1 text-sm leading-[1.25]">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </TopCard>
    </TodayPage>
  )
}
