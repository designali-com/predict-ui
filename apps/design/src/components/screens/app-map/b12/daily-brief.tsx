import { GoodToKnow } from "../b01/parts"
import { SummaryCard } from "../b05/parts"
import { CardHead, TodayCard, TodayPage } from "./parts"

export const title = "Daily brief"

// Figma 917:2674: the Daily brief open on Today. Three things worth knowing:
// sleep 40 min shorter, HRV steady, a light day suggested, then Good to know.
export default function DailyBrief() {
  return (
    <TodayPage body={false}>
      <TodayCard top={290} className="h-[486px] [&_[data-tone=lavender]]:rounded-[19px]">
        <CardHead title="Daily brief" detail="Three things worth knowing." open="Open daily brief" />
        <div className="flex w-full flex-col gap-1.5">
          <SummaryCard title="Sleep was 40 min shorter" detail="Compared with your 14-night average." />
          <SummaryCard title="HRV is steady" detail="Within your usual range." />
          <SummaryCard title="Light day suggested" detail="Keep effort easy today." />
          <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
        </div>
      </TodayCard>
    </TodayPage>
  )
}
