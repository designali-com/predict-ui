import { AllMetricsCard, ChallengeRing, FamilyCard, FamilyPage } from "./parts"

export const title = "iPhone 18 Pro - 198"

// Figma 906:25525: on Twin, the family challenge, 10,000 steps in week 1, as a
// 240px ring about three quarters done, then the "All metrics" card with
// today's wave and its Sleep Score pill.

export default function IPhone18Pro198() {
  return (
    <FamilyPage>
      <FamilyCard title="Family challenge" detail="10,000 steps, week 1.">
        <ChallengeRing progress={0.74} value="10K" label="week 1" />
      </FamilyCard>
      <AllMetricsCard />
    </FamilyPage>
  )
}
