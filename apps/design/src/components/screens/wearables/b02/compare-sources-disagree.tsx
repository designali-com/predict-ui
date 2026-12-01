import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { ActionPair, MetricPage, PageSheet, PrimaryAction, SheetFact, SoftAction, SourceCard } from "./parts"
import { DisagreeCard } from "./sources-disagree"

export const title = "Compare sources, disagree"

// Figma 1278:52139: the Compare devices sheet over Resting heart rate: Garmin 62,
// Apple Watch 58, why the Garmin is used and what that changes, and Close.

export default function CompareSourcesDisagree() {
  return (
    <MetricPage
      overlay={
        <PageSheet top={283} title="Compare devices" lead="Resting heart rate, Mon 23 Nov. 4 bpm apart.">
          <SheetFact title="Garmin Forerunner, used">62 bpm. No usual yet on your Garmin.</SheetFact>
          <SheetFact title="Apple Watch">58 bpm.</SheetFact>
          <SheetFact title="Why the Garmin">
            Because it is worn through the night more reliably. The two are never averaged.
          </SheetFact>
          <SheetFact title="What this changes">
            Predict speaks more carefully about this value until they agree.
          </SheetFact>
          <PredictButton block>Close</PredictButton>
        </PageSheet>
      }
    >
      <DisagreeCard />
      <SourceCard device="Garmin Forerunner" detail="Used on Mon 23 Nov. No usual yet on your Garmin.">
        <ActionPair>
          <PrimaryAction>Sync now</PrimaryAction>
          <SoftAction>Ask AI</SoftAction>
        </ActionPair>
      </SourceCard>
    </MetricPage>
  )
}
