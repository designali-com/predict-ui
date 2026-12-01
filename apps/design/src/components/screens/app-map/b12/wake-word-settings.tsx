import { GoodToKnow } from "../b01/parts"
import { SwitchList } from "../b04/parts"
import { WhitePage } from "../b05/parts"

export const title = "Wake word settings"

// Figma 915:3216: Wake word, say "Hey Predict". Hands-free on, Only on charger
// off, then a note.
export default function WakeWordSettings() {
  return (
    <WhitePage title="Wake word" lead={'Say "Hey Predict".'}>
      <SwitchList
        rows={[
          { label: "Hands-free", on: true },
          { label: "Only on charger" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
