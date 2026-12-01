import { PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GlassSheet, RestingWeekPage, SheetFact } from "./parts"

export const title = "4 Compare sources"

// Figma 1273:50387: "Compare devices" over the resting heart rate page. The
// Garmin is used, the Apple Watch read 58, and why the Garmin: the two are
// never averaged.

export default function CompareSources() {
  return (
    <Screen>
      <RestingWeekPage
        sheet={
          <GlassSheet title="Compare devices" description="Resting heart rate, Mon 23 Nov. Both worn.">
            <SheetFact title="Garmin Forerunner, used">61 bpm. No usual yet on your Garmin.</SheetFact>
            <SheetFact title="Apple Watch">58 bpm.</SheetFact>
            <SheetFact title="Why the Garmin">
              Because it is worn through the night more reliably. 3 bpm apart, so they agree. The two are never
              averaged.
            </SheetFact>
            <PredictButton size="lg" block>
              Close
            </PredictButton>
          </GlassSheet>
        }
      />
    </Screen>
  )
}
