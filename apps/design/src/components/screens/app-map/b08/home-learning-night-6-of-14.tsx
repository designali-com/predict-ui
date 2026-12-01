import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { FlowPage, GoodToKnow, HomeDock, LearningRing, StatusChip } from "./parts"

export const title = "Home: learning (night 6 of 14)"

// Figma 915:5273: the white Home while Predict learns your normal. Night 6 of
// 14 on the ring, "Collecting", the placeholder note and the five-tab dock.

export default function HomeLearningNight6Of14() {
  return (
    <FlowPage title="Home" lead="Learning your normal" back={false} overlay={<HomeDock active="Home" />}>
      <SurfaceCard tone="lavender" radius="lg" padding="lg" className="w-full items-center gap-3">
        <LearningRing night={6} of={14} fraction={0.74} />
        <StatusChip className="w-[82px]">Collecting</StatusChip>
      </SurfaceCard>
      <GoodToKnow radius="lg" glow>
        Placeholder values for design review.
      </GoodToKnow>
    </FlowPage>
  )
}
