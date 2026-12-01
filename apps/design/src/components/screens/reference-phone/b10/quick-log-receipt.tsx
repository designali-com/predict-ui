import { SparkleIcon, UtensilsIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Quick log / Receipt"

// Figma 903:5697: the Quick log receipt. "Saved", added to today: Lunch
// (520 kcal) and Protein (24 g), Good to know, and Done.
export default function QuickLogReceipt() {
  return (
    <WhitePage title="Saved" lead="Added to today">
      <MeasureList
        rows={[
          { icon: <UtensilsIcon />, title: "Lunch", meta: "520 kcal" },
          { icon: <SparkleIcon />, title: "Protein", meta: "24 g" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Done</PredictButton>
    </WhitePage>
  )
}
