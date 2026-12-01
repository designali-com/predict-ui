import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { FactCard, GlassPanel, GoodToKnow, PanelScene } from "./parts"

export const title = "Nutrition today"

// Figma 915:12456: Nutrition today, protein 82 of 110 g, the day's meals and the
// snack still to add, with Log a meal. The everything menu is open in the dock.
export default function NutritionToday() {
  return (
    <PanelScene dock="menu">
      <GlassPanel title="Nutrition today" description="Protein 82 of 110 g." top={151} height={562} spread>
        <div className="flex flex-col gap-2.5">
          <FactCard title="Breakfast">Paneer bhurji, 28 g protein</FactCard>
          <FactCard title="Lunch">Dal, rice, curd, 31 g protein</FactCard>
          <FactCard title="Snack">Add 20 g protein</FactCard>
          <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
        </div>
        <PredictButton block>Log a meal</PredictButton>
      </GlassPanel>
    </PanelScene>
  )
}
