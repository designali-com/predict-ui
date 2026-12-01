import { AppChip, SurfaceCard } from "@workspace/ui/predict/app"

import { ScoreRing, TwinPage } from "./parts"

export const title = "iPhone 18 Pro - 173"

// Figma 903:3169: the blood score card on Twin, "From your latest report.",
// its ring counting 82 days, marked Good.
export default function IPhone18Pro173() {
  return (
    <TwinPage header="back" contentClassName="pt-10">
      <SurfaceCard padding="none" className="h-[461px] w-[381px] items-center justify-between p-[30px]">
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
