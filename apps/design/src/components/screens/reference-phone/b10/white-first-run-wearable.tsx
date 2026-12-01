import { WatchIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "White: First run / Wearable"

// Figma 903:6546: first-run wearable step, "Optional.": Apple Watch and Garmin
// rows, Good to know, and Skip.
export default function WhiteFirstRunWearable() {
  return (
    <WhitePage title="Wearable" lead="Optional.">
      <MeasureList
        rows={[
          { icon: <WatchIcon />, title: "Apple Watch" },
          { icon: <WatchIcon />, title: "Garmin" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Skip</PredictButton>
    </WhitePage>
  )
}
