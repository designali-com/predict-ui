import { Check } from "lucide-react"

import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BodyCard, BodyCardText, BodyCardTitle, TodayPage } from "./parts"

export const title = "Results ready"

// Figma 1207:6799: Today when lab results arrive: "Your results are ready",
// Apollo Diagnostics, 12 Nov 2026, and See the report.

export default function ResultsReady() {
  return (
    <TodayPage today="soft" chips={{ muscle: [230, 422], twin: [26, 512] }}>
      <BodyCard className="top-[595px]">
        <div className="flex w-full items-center gap-2.5">
          <IconTile className="rounded-full [&_svg:not([class*='size-'])]:size-[22px]">
            <Check strokeWidth={2} />
          </IconTile>
          <BodyCardTitle className="min-w-0 flex-1">Your results are ready</BodyCardTitle>
        </div>
        <BodyCardText>Apollo Diagnostics, 12 Nov 2026.</BodyCardText>
        <div className="flex w-full pt-1">
          <PredictButton size="md" block>
            See the report
          </PredictButton>
        </div>
      </BodyCard>
    </TodayPage>
  )
}
