import { DesktopPage, GoodToKnow, TintField } from "../b01/parts"
import { PrimaryAction } from "./parts"

export const title = "Quick log / Drinks"

// Figma 903:14852: desktop drink log, Drink and Amount fields, Add, and a Good to know card.
export default function QuickLogDrinks() {
  return (
    <DesktopPage title="Log a drink" lead="Water, tea, coffee." aside={<GoodToKnow />}>
      <TintField label="Drink" defaultValue="Water" />
      <TintField label="Amount" defaultValue="250 ml" />
      <div className="flex gap-3">
        <PrimaryAction>Add</PrimaryAction>
      </div>
    </DesktopPage>
  )
}
