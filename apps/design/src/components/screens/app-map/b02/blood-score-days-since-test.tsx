import { AppChip, SurfaceCard } from "@workspace/ui/predict/app"

import { ScoreRing, TwinPage } from "./parts"

export const title = "Blood score (days since test)"

// Figma 915:11129: the blood score card on Twin, its ring counting 82 days since the latest report, marked Good.
export default function BloodScoreDaysSinceTest() {
  return (
    <TwinPage>
      <SurfaceCard
        padding="none"
        className="absolute top-[152px] left-[10px] h-[461px] w-[381px] items-center justify-between p-[30px]"
      >
        <div className="flex flex-col items-center gap-2.5 text-center">
          <h1 className="text-[30px] leading-9 font-medium text-foreground">Blood score</h1>
          <p className="text-base leading-5 text-foreground">From your latest report.</p>
        </div>
        <ScoreRing value={82} unit="days" fraction={0.8} />
        <AppChip size="sm" className="h-[23px] px-3 font-normal text-foreground dark:text-foreground">
          Good
        </AppChip>
      </SurfaceCard>
    </TwinPage>
  )
}
