import {
  ActionPair,
  GapWeekChart,
  MetricPage,
  MetricText,
  MetricTitle,
  NoReadingHead,
  PageCard,
  SoftAction,
  SourceCard,
} from "./parts"

export const title = "No value"

// Figma 1278:52265: Resting heart rate with no reading last night: six nights on
// the usual band and nothing for last night; wear the watch tonight.

export default function NoValue() {
  return (
    <MetricPage>
      <PageCard>
        <MetricTitle>Resting heart rate</MetricTitle>
        <NoReadingHead label="No reading" when="Last night" />
        <MetricText>
          Your watch recorded no night, or it has not reached Predict yet. Wear it tonight and the next value may show
          tomorrow.
        </MetricText>
        <GapWeekChart
          low={55}
          high={62}
          missing="none"
          days={[
            { label: "T", value: 60 },
            { label: "F", value: 57 },
            { label: "S", value: 61 },
            { label: "S", value: 59 },
            { label: "M", value: 57 },
            { label: "T", value: 60 },
            { label: "Last night", value: null },
          ]}
          label="Six nights inside your usual. No reading last night."
        />
      </PageCard>
      <SourceCard device="Apple Watch" detail="One reading a night. See how sure we are.">
        <ActionPair>
          <SoftAction>Sync now</SoftAction>
          <SoftAction>Ask AI</SoftAction>
        </ActionPair>
      </SourceCard>
    </MetricPage>
  )
}
