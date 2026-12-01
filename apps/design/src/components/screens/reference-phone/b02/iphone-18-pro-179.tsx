import { PredictButton } from "@workspace/ui/predict/app"

import { FactCard, GlassPanel, GoodToKnow, PanelScene } from "./parts"

export const title = "iPhone 18 Pro - 179"

// Figma 903:3906: the GLP-1 plan's week: "This week, week 2 of treatment",
// three tips (protein, hydration, strength), a Good to know note and Log a
// meal, with the everything menu open in the dock.
const TIPS = [
  { title: "Protein goal", text: "Aim for 1.2 g per kg." },
  { title: "Hydration", text: "Drink steadily through the day." },
  { title: "Strength", text: "Two short sessions." },
]

export default function IPhone18Pro179() {
  return (
    <PanelScene dock="menu">
      <GlassPanel title="This week" description="Week 2 of treatment." top={151} height={562} spread>
        <div className="flex flex-col gap-3.5">
          {TIPS.map((tip) => (
            <FactCard key={tip.title} title={tip.title}>
              {tip.text}
            </FactCard>
          ))}
          <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
        </div>
        <PredictButton block>Log a meal</PredictButton>
      </GlassPanel>
    </PanelScene>
  )
}
