import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CenteredPage, GoodToKnow, LineCard } from "./parts"

export const title = "Start / Start"

// Figma 903:9990: desktop Get started, the three steps to a first result, "Begin" and a Good to know note.
export default function StartStart() {
  return (
    <CenteredPage title="Get started" lead="Three steps to your first result.">
      <div className="flex w-full flex-col items-center gap-7">
        <div className="flex w-full flex-col items-center gap-5">
          <LineCard title="1. Confirm who you are" text="Name and birth date come from your lab booking." />
          <LineCard title="2. Pick your choices" text="Nothing is on until you switch it on." />
          <LineCard title="3. See your report" text="Usually ready within 48 hours." />
          <PredictButton className="px-6">Begin</PredictButton>
        </div>
        <GoodToKnow centered>It takes about two minutes.</GoodToKnow>
      </div>
    </CenteredPage>
  )
}
