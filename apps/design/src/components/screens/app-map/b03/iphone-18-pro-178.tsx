import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { FactCard, GlassPanel, GoodToKnow, PanelScene } from "./parts"

export const title = "iPhone 18 Pro - 178"

// Figma 915:11425: Context for this report (fasting, recent illness, supplements)
// with Save context. The frame is drawn at 40% opacity in the map.
export default function IPhone18Pro178() {
  return (
    <PanelScene className="opacity-40">
      <GlassPanel title="Context for this report" description="Anything that may affect results." top={151} height={601}>
        <div className="flex flex-col gap-2.5">
          <FactCard title="Fasting">Yes, 12 hours.</FactCard>
          <FactCard title="Recent illness">None.</FactCard>
          <FactCard title="Supplements">Vitamin D.</FactCard>
          <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
        </div>
        <PredictButton block>Save context</PredictButton>
      </GlassPanel>
    </PanelScene>
  )
}
