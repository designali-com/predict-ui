import { ShareSwitch } from "@workspace/ui/predict/app/family"
import { cn } from "@workspace/ui/lib/utils"

import { FactRow, TodayPage, TopCard, TopCardText, TopCardTitleRow } from "./parts"

export const title = "Streak"

// Figma 1111:12299: the Streak card over Today: 12 days in a row, two weeks of days
// with Friday 13 open, the longest run, what keeps a day, and the show-my-streak switch.

const weeks = [
  ["T", "F", "S", "S", "M", "T", "W"],
  ["T", "F", "S", "S", "M", "T", "W"],
]

export default function Streak() {
  return (
    <TodayPage>
      <TopCard>
        <TopCardTitleRow>Streak</TopCardTitleRow>
        <p className="flex w-full items-center gap-2.5 leading-[1.25] whitespace-nowrap">
          <span className="text-[58px] font-medium">12</span>
          <span className="text-base text-subtle">days in a row</span>
        </p>
        {weeks.map((week, w) => (
          <ol key={w} className="flex w-full items-center justify-between" aria-label={w === 0 ? "First week" : "Second week"}>
            {week.map((day, d) => {
              const open = w === 0 && d === 1
              return (
                <li
                  key={d}
                  aria-label={open ? `${day}, open` : `${day}, kept`}
                  className={cn(
                    "flex size-[38px] items-center justify-center rounded-full text-sm leading-[1.25] font-medium",
                    open
                      ? "border-[1.5px] border-dashed border-brand text-brand dark:border-primary dark:text-primary"
                      : "bg-brand text-white"
                  )}
                >
                  {day}
                </li>
              )
            })}
          </ol>
        ))}
        <TopCardText>12 to 25 November. Friday 13 is open.</TopCardText>
        <div className="flex w-full flex-col gap-2">
          <FactRow title="Longest run 12 days">Kept for good, whatever comes next.</FactRow>
          <FactRow title="What keeps a day">Any log, or a night your watch synced.</FactRow>
        </div>
        <ShareSwitch label="Show my streak" defaultChecked className="h-auto px-3 py-1.5" />
      </TopCard>
    </TodayPage>
  )
}
