import {
  ActionPair,
  GapWeekChart,
  MetricPage,
  MetricText,
  MetricTitle,
  NoReadingHead,
  PageCard,
  PrimaryAction,
  SoftAction,
  SourceCard,
} from "./parts"

export const title = "Gap: not synced"

// Figma 1278:51895: Resting heart rate with no reading since Sunday 22 Nov: the
// watch has not synced, the last three nights are open rings, Sync now.

export default function GapNotSynced() {
  return (
    <MetricPage>
      <PageCard>
        <MetricTitle>Resting heart rate</MetricTitle>
        <NoReadingHead label="No reading yet" when="Since Sunday 22 Nov" />
        <MetricText>
          No new readings from your Apple Watch. Nothing since Sunday 22 Nov. Keep your Apple Watch near your phone,
          then sync.
        </MetricText>
        <GapWeekChart
          low={55}
          high={62}
          days={[
            { label: "T", value: 60 },
            { label: "F", value: 57 },
            { label: "S", value: 61 },
            { label: "S", value: 59 },
            { label: "M", value: null },
            { label: "T", value: null },
            { label: "Last night", value: null },
          ]}
          label="Four nights inside your usual, then three nights not synced."
        />
      </PageCard>
      <SourceCard device="Apple Watch" detail="One reading a night. See how sure we are.">
        <ActionPair>
          <PrimaryAction>Sync now</PrimaryAction>
          <SoftAction>Ask AI</SoftAction>
        </ActionPair>
      </SourceCard>
    </MetricPage>
  )
}
