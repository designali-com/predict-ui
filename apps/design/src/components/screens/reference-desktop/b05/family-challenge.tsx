import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopPage, GoodToKnow, ProgressRing, SplitLayout, SuccessChip } from "./parts"

export const title = "Family / Challenge"

// Figma 903:12864: "Family challenge", 10,000 steps in week 1: a 5.5k average ring and 2nd place.
export default function FamilyChallenge() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Family challenge"
        lead="10,000 steps, week 1."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <SurfaceCard tone="lavender" padding="lg" className="w-full items-center gap-3">
          <ProgressRing value={5500} max={10000} label="5.5k" caption="avg steps" />
          <SuccessChip>2nd place</SuccessChip>
        </SurfaceCard>
      </SplitLayout>
    </DesktopPage>
  )
}
