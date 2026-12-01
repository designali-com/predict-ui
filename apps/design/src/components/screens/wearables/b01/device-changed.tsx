import { PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GlassSheet, RestingWeekPage, SheetFact } from "./parts"

export const title = "Device changed"

// Figma 1278:51757: a sheet over the Month view after a second watch was
// added. Garmin before 4 Nov, Apple Watch since; nights before are not
// compared with these.

export default function DeviceChanged() {
  return (
    <Screen>
      <RestingWeekPage
        range="month"
        sheet={
          <GlassSheet
            title="You added a second watch"
            description="Since 4 Nov you wear your Apple Watch at night."
          >
            <SheetFact title="Before 4 Nov">Garmin Forerunner</SheetFact>
            <SheetFact title="Since 4 Nov">Apple Watch</SheetFact>
            <p className="w-full text-[15px] leading-[1.25]">
              Nights before it are not compared with these. The Garmin is still connected. It is not worn at night day
              to day.
            </p>
            <PredictButton size="lg" block>
              Got it
            </PredictButton>
          </GlassSheet>
        }
      />
    </Screen>
  )
}
