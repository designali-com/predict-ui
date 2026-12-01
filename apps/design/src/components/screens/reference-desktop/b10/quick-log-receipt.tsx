import { Beef, Utensils } from "lucide-react"

import { Actions, DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Quick log / Receipt"

// Figma 903:15598: the log receipt on desktop, "Saved", added to today: lunch 520 kcal and protein 24 g, with Done.
export default function QuickLogReceipt() {
  return (
    <DesktopPage title="Saved" lead="Added to today" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <Utensils />, title: "Lunch", meta: "520 kcal" },
          { icon: <Beef />, title: "Protein", meta: "24 g" },
        ]}
      />
      <Actions primary="Done" />
    </DesktopPage>
  )
}
