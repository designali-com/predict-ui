import { MetricHeadline } from "@workspace/ui/predict/app/metric-charts"

import {
  ActionPair,
  MetricPage,
  MetricText,
  MetricTitle,
  PageCard,
  PairsWeekChart,
  PrimaryAction,
  SoftAction,
  SourceCard,
  type PairReading,
} from "./parts"

export const title = "4 Saved, with undo"

// Figma 1278:53608: Blood pressure after saving 120/80 by hand: this week's
// readings as capsules against example limits, the home cuff as the source.

const WEEK: PairReading[] = [
  { label: "Sat", upper: 124, lower: 82, when: "morning" },
  { label: "Sat", upper: 118, lower: 78, when: "evening" },
  { label: "Mon", upper: 122, lower: 80, when: "morning" },
  { label: "Mon", upper: 126, lower: 84, when: "evening" },
  { label: "Tue", upper: 119, lower: 79, when: "evening" },
  { label: "Today", upper: 120, lower: 80, when: "latest" },
]

export default function SavedWithUndo() {
  return (
    <MetricPage>
      <PageCard>
        <MetricTitle>Blood pressure</MetricTitle>
        <MetricHeadline value="120/80" unit="mmHg" when="Just now" className="[&>span:first-child]:text-5xl" />
        <MetricText>120 over 80 on your home cuff. Your 6 readings this week: 118 to 126 over 78 to 84.</MetricText>
        <PairsWeekChart readings={WEEK} />
      </PageCard>
      <SourceCard
        device="Home cuff"
        detail="Entered by you, a minute ago."
        explain="The pressure in your arteries as your heart beats (top number) and rests between beats (bottom number)."
      >
        <ActionPair>
          <PrimaryAction>Add</PrimaryAction>
          <SoftAction>Ask AI</SoftAction>
        </ActionPair>
      </SourceCard>
    </MetricPage>
  )
}
