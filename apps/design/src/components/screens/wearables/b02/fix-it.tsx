import { MetricHeadline, UsualRangeChart } from "@workspace/ui/predict/app/metric-charts"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { MetricPage, MetricText, MetricTitle, PageCard, PageSheet, SheetFact, SoftAction, SourceCard } from "./parts"

export const title = "Fix it"

// Figma 1278:52494: the Fix this reading sheet over Resting heart rate 58 bpm:
// leave it out of your range (it stays in your record) or change a typed value.

export default function FixIt() {
  return (
    <MetricPage
      overlay={
        <PageSheet top={439} title="Fix this reading" lead="58 bpm, last night, Apple Watch.">
          <SheetFact title="Leave it out">Not used for your range. It stays in your record.</SheetFact>
          <SheetFact title="Change the value">Only for readings you type in yourself.</SheetFact>
          <PredictButton block>Leave it out</PredictButton>
          <PredictButton variant="accent" block className="text-sm leading-5">
            Close
          </PredictButton>
        </PageSheet>
      }
    >
      <UsualReadyCard />
      <WatchSourceCard />
    </MetricPage>
  )
}

const WEEK = [
  { label: "T", value: 60 },
  { label: "F", value: 57 },
  { label: "S", value: 61 },
  { label: "S", value: 59 },
  { label: "M", value: 57 },
  { label: "T", value: 60 },
  { label: "Last night", value: 58 },
]

/** Resting heart rate, 58 bpm last night, now that the usual range is known. */
export function UsualReadyCard() {
  return (
    <PageCard>
      <MetricTitle>Resting heart rate</MetricTitle>
      <MetricHeadline value="58" unit="bpm" when="Last night" />
      <MetricText>Your usual range so far is 55 to 62. Now Predict can tell you when a night is different.</MetricText>
      <UsualRangeChart low={55} high={62} days={WEEK} />
    </PageCard>
  )
}

export function WatchSourceCard() {
  return (
    <SourceCard device="Apple Watch" detail="One reading a night. See how sure we are.">
      <SoftAction>Ask AI</SoftAction>
    </SourceCard>
  )
}
