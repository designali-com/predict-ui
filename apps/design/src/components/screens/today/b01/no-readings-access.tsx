import { VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AgeChips, DailyBriefCard, NoReadingsNotice, TodayDock, TodayHero } from "./parts"

export const title = "No readings, access"

// Figma 1109:11329: no readings are arriving, so a notice sits above the body
// with Open Settings. The body, chips and brief move down below it.
export default function NoReadingsAccess() {
  return (
    <Screen>
      <TodayHero expanded bodyTop={458} />
      <NoReadingsNotice
        title="No readings are arriving"
        body="Access may be off, or your watch has not written anything yet. Check what Predict may read."
        action="Open Settings"
      />
      <AgeChips offset={218} />
      <DailyBriefCard className="top-[702px]" />
      <VioletBackdrop variant="fade" className="z-30" />
      <TodayDock />
    </Screen>
  )
}
