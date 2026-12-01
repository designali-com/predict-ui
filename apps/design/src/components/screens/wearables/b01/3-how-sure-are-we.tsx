import { PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GlassSheet, RestingWeekPage, SheetFact } from "./parts"

export const title = "3 How sure are we"

// Figma 1273:50240: "How sure are we?" rises over the resting heart rate page.
// The source, the nights behind it, the second device and what it means, with
// Compare devices, Fix this reading and Close.

export default function HowSureAreWe() {
  return (
    <Screen>
      <RestingWeekPage
        sheet={
          <GlassSheet title="How sure are we?" description="What stands behind 58 bpm.">
            <SheetFact title="Source">Apple Watch, last night</SheetFact>
            <SheetFact title="Nights">21 of the last 28, from Apple Watch. Your usual range is not a diagnosis.</SheetFact>
            <SheetFact title="Second device">Garmin Forerunner. Not worn last night.</SheetFact>
            <SheetFact title="What this means">
              Enough nights for a usual range so far. At 28 nights it is your usual range.
            </SheetFact>
            <PredictButton size="lg" block>
              Compare devices
            </PredictButton>
            <PredictButton variant="accent" size="lg" block className="text-sm leading-5">
              Fix this reading
            </PredictButton>
            <PredictButton variant="accent" size="lg" block className="text-sm leading-5">
              Close
            </PredictButton>
          </GlassSheet>
        }
      />
    </Screen>
  )
}
