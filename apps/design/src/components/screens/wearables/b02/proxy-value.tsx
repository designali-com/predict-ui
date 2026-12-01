import { MetricPage, MetricText, MetricTitle, NoReadingHead, PageCard, SoftAction, SourceCard } from "./parts"

export const title = "Proxy value"

// Figma 1278:52388: Deep sleep with no reading last night. Time asleep, 7 h 40 m,
// is shown as a related measure, not a stand-in.

export default function ProxyValue() {
  return (
    <MetricPage>
      <PageCard>
        <MetricTitle>Deep sleep</MetricTitle>
        <NoReadingHead label="No reading" when="Last night" />
        <MetricText>No deep sleep reading last night. Time asleep is related, but not the same measure.</MetricText>
        <dl className="flex h-[86px] w-full items-start justify-between pt-3 pr-[38px] text-[15px] leading-[1.25]">
          <dt>Time asleep</dt>
          <dd className="font-medium">7 h 40 m</dd>
        </dl>
      </PageCard>
      <SourceCard
        device="Apple Watch"
        detail="One reading a night. See how sure we are."
        explain="Minutes of deep sleep, the slow-wave stage your watch estimates from movement and heart rate."
      >
        <SoftAction>Ask AI</SoftAction>
      </SourceCard>
    </MetricPage>
  )
}
