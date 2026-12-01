import { VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AgeChips, DailyBriefCard, NoReadingsNotice, TodayDock, TodayHero } from "./parts"

export const title = "No readings, home scale"

// Figma 1111:11654: the home scale has sent nothing since Monday, so the
// notice above the body offers Sync now.
export default function NoReadingsHomeScale() {
  return (
    <Screen>
      <TodayHero expanded bodyTop={458} />
      <NoReadingsNotice
        title="No new readings from your home scale"
        body="Nothing since Monday. Open Predict near the scale, then sync."
        action="Sync now"
      />
      <AgeChips offset={218} />
      <DailyBriefCard className="top-[702px]" />
      <VioletBackdrop variant="fade" className="z-30" />
      <TodayDock />
    </Screen>
  )
}
