import { Sparkle, Utensils } from "lucide-react"

import { GoodToKnow, MeasureList, PageAction, PlainPage } from "./parts"

export const title = "Receipt (Saved)"

// Figma 915:1037: the quick log receipt. "Saved, added to today": lunch
// 520 kcal and protein 24 g, a Good to know note and Done.
export default function ReceiptSaved() {
  return (
    <PlainPage title="Saved" lead="Added to today" back>
      <MeasureList
        rows={[
          { icon: <Utensils />, title: "Lunch", meta: "520 kcal" },
          { icon: <Sparkle />, title: "Protein", meta: "24 g" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PageAction>Done</PageAction>
    </PlainPage>
  )
}
