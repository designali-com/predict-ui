import { FactRow, TodayPage, TopCard, TopCardText, TopCardTitleRow } from "./parts"

export const title = "Week in review"

// Figma 1111:13540: the Week in review card open over Today: Vitamin D then and now
// against the lab's range, sleep with no clear change, and 7 of 7 days kept.

function Reading({ when, value, note }: { when: string; value: string; note: string }) {
  return (
    <div className="flex flex-1 flex-col gap-1.5 rounded-[14px] bg-background px-3 py-3.5">
      <p className="text-xs leading-[1.25]">{when}</p>
      <p className="text-[21px] leading-[1.2] font-medium whitespace-nowrap">{value}</p>
      <p className="text-xs leading-[1.25] text-subtle">{note}</p>
    </div>
  )
}

export default function WeekInReview() {
  return (
    <TodayPage chips={null}>
      <TopCard>
        <TopCardTitleRow>Week in review</TopCardTitleRow>
        <TopCardText>16 to 22 November, ready Sunday</TopCardText>
        <div className="flex w-full flex-col gap-3 rounded-[19px] bg-lavender px-[18px] py-4 dark:bg-white/10">
          <p className="text-[17px] leading-[1.25] font-medium">Vitamin D</p>
          <div className="flex gap-2">
            <Reading when="Then, Jun 2026" value="18 ng/mL" note="Below your lab’s range" />
            <Reading when="Now, Nov 2026" value="31 ng/mL" note="In your lab’s range" />
          </div>
          <a href="#" className="text-sm leading-[1.25] font-medium text-brand dark:text-primary">
            See the report
          </a>
        </div>
        <div className="flex w-full flex-col gap-2">
          <FactRow title="Sleep: no clear change">Inside your usual range so far this week.</FactRow>
          <FactRow title="7 of 7 days kept">A log or a synced night each day.</FactRow>
        </div>
      </TopCard>
    </TodayPage>
  )
}
