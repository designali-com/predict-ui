import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BodyCard, BodyCardText, BodyCardTitle, TodayPage } from "./parts"

export const title = "No data yet"

// Figma 1205:6102: Today before any reading: "Nothing here yet" over the body,
// with Add a report and Connect a device.

export default function NoDataYet() {
  return (
    <TodayPage chips={{ muscle: [220, 372], twin: [26, 432] }}>
      <BodyCard className="top-[546px]">
        <BodyCardTitle>Nothing here yet</BodyCardTitle>
        <BodyCardText>Your first reading will show here. Add a report, or connect a watch or ring.</BodyCardText>
        <PredictButton variant="accent" size="md" block>
          Add a report
        </PredictButton>
        <PredictButton variant="on-dark" size="md" block>
          Connect a device
        </PredictButton>
      </BodyCard>
    </TodayPage>
  )
}
