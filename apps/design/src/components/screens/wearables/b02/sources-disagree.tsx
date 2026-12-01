import { MetricHeadline } from "@workspace/ui/predict/app/metric-charts"

import {
  ActionPair,
  DeviceLanesChart,
  MetricPage,
  MetricText,
  MetricTitle,
  NoteChip,
  PageCard,
  PrimaryAction,
  SoftAction,
  SourceCard,
} from "./parts"

export const title = "Sources disagree"

// Figma 1278:52019: Resting heart rate 62 bpm on Mon 23 Nov. The Garmin and the
// Apple Watch differ, Predict uses the Garmin; the two lanes show both readings.

export default function SourcesDisagree() {
  return (
    <MetricPage>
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

/** The metric card when two devices read the same night differently. */
export function DisagreeCard() {
  return (
    <PageCard>
      <MetricTitle>Resting heart rate</MetricTitle>
      <MetricHeadline value="62" unit="bpm" when="Mon 23 Nov" />
      <NoteChip>Two devices differ</NoteChip>
      <MetricText>
        Your Garmin read 62 bpm and your Apple Watch read 58. Predict is using the Garmin, because it is worn through
        the night more reliably.
      </MetricText>
      <DeviceLanesChart
        used={{ device: "Garmin", value: 62 }}
        other={{ device: "Apple Watch", value: 58 }}
        note="No usual yet on your Garmin."
      />
    </PageCard>
  )
}
