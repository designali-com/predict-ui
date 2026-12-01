import { SurfaceCard } from "@workspace/ui/predict/app"
import { DesktopPage, GoodToKnow, ProgressRing, ToneChip, WideLayout } from "./parts"

export const title = "Plans / Trial run"

// Figma 903:12281: a supplement trial in progress, day 12 of 28 on a progress ring, "On track".
export default function PlansTrialRun() {
  return (
    <DesktopPage>
      <WideLayout
        title="Trial in progress"
        lead="Day 12 of 28."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <SurfaceCard tone="lavender" padding="lg" className="w-full items-center gap-3">
          <ProgressRing value={12} max={28} caption="of 28 days" />
          <ToneChip>On track</ToneChip>
        </SurfaceCard>
      </WideLayout>
    </DesktopPage>
  )
}
