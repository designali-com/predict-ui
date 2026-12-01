import { Droplet } from "lucide-react"

import { CardAction, FieldRow, LogCard, LogCardHeader, TodayScene } from "./parts"

export const title = "Drink card"

// Figma 1096:6685: the pod turned into the Drink card: water, 250 ml, Add drink.
export default function DrinkCard() {
  return (
    <TodayScene pills={322} today="soft" ask="open">
      <LogCard label="Log a drink">
        <LogCardHeader icon={Droplet} title="Drink" />
        <FieldRow label="Drink" value="Water" />
        <FieldRow label="Amount" value="250 ml" />
        <CardAction>Add drink</CardAction>
      </LogCard>
    </TodayScene>
  )
}
