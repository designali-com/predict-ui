import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CenteredPage, GoodToKnow, SwitchRow } from "./parts"

export const title = "Start / Consent"

// Figma 903:9920: desktop consent, four switches that start off, "Save choices" and a Good to know note.
export default function StartConsent() {
  return (
    <CenteredPage title="Your choices" lead="Switch on only what you are happy with.">
      <div className="flex w-full flex-col items-center gap-7">
        <div className="flex w-full flex-col items-center gap-5">
          <SurfaceCard tone="lavender" padding="none" className="w-full divide-y divide-border p-2">
            <SwitchRow label="Show my results in the app" />
            <SwitchRow label="Share results with my doctor" />
            <SwitchRow label="Connect a wearable" />
            <SwitchRow label="Send me reminders" />
          </SurfaceCard>
          <PredictButton className="px-6">Save choices</PredictButton>
        </div>
        <GoodToKnow centered>Nothing is switched on in advance. You can change these any time in You.</GoodToKnow>
      </div>
    </CenteredPage>
  )
}
