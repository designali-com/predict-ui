import { SurfaceCard } from "@workspace/ui/predict/app"
import { CenteredLayout, DesktopPage, GoodToKnow, ProgressRing, ToneChip } from "./parts"

export const title = "Start / Learning period"

// Figma 903:10312: learning your normal, night 6 of 14 on a progress ring, "Collecting".
export default function StartLearningPeriod() {
  return (
    <DesktopPage>
      <CenteredLayout
        top={306}
        title="Learning your normal"
        lead="Night 6 of 14."
        side={<GoodToKnow centered>Your score starts once we know what is normal for you.</GoodToKnow>}
      >
        <SurfaceCard tone="lavender" padding="lg" className="w-full items-center gap-3">
          <ProgressRing value={6} max={14} caption="of 14 nights" />
          <ToneChip>Collecting</ToneChip>
        </SurfaceCard>
      </CenteredLayout>
    </DesktopPage>
  )
}
