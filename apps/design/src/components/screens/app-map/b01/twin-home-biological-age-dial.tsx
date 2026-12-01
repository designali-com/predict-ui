import { AppChip } from "@workspace/ui/predict/app"
import { BioClock } from "@workspace/ui/predict/bio-clock"

import { HeartSystemCard, SystemTabs, TwinPage } from "./parts"

export const title = "Twin home (biological age dial)"

// Figma 915:10435: Twin home. The age dial (38 of 44, 7 years under, 76.8%),
// "3.6 years younger than your calendar age", 0.87× ageing pace, the body
// system tabs with Heart selected, and the heart card under them.
export default function TwinHomeBiologicalAgeDial() {
  return (
    <TwinPage contentClassName="gap-0">
      <BioClock
        bioAge={38}
        chronologicalAge={44}
        yearsValue="-7 years"
        value="76.8%"
        size={285}
        className="mt-[3px] text-foreground"
      />
      <p className="mt-6 w-[270px] text-center text-xl leading-[1.25] text-foreground">
        3.6 years younger than your calendar age
      </p>
      <AppChip className="mt-5 px-3.5 text-xs font-normal text-foreground dark:text-foreground">
        0.87× ageing pace
      </AppChip>
      <div className="mt-[26px]">
        <SystemTabs systems={["Heart", "Immune", "Bones", "Brain"]} />
      </div>
      <div className="mt-[11px]">
        <HeartSystemCard />
      </div>
    </TwinPage>
  )
}
