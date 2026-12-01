import { Actions, DesktopPage, GoodToKnow, InfoCard, WideLayout } from "./parts"

export const title = "Plans / Supplement"

// Figma 903:12167: the Predict + muscle-nutrition supplement: serving, maker, not a medicine, Start a trial.
export default function PlansSupplement() {
  return (
    <DesktopPage>
      <WideLayout
        title="Predict +"
        lead="Muscle-nutrition supplement."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <InfoCard title="Daily serving">One scoop with water.</InfoCard>
        <InfoCard title="Made by">A contract manufacturer.</InfoCard>
        <InfoCard title="Not a medicine">Ask your doctor first.</InfoCard>
        <Actions primary="Start a trial" />
      </WideLayout>
    </DesktopPage>
  )
}
