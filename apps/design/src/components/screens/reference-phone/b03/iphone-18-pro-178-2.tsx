import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { FactCard, GlassPanel, GoodToKnow, PanelScene } from "./parts"

export const title = "iPhone 18 Pro - 178"

// Figma 903:2946: Context for this report on Twin (fasting, recent illness,
// supplements) and Save context.
export default function IPhone18Pro178() {
  return (
    <PanelScene>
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
