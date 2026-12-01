import { GoodToKnow, Hairline, LavenderCard, SwitchRow, WhitePage } from "./parts"

export const title = "AI, voice, tablet / Wake word"

// Figma 903:5071: the wake word settings, 'Say "Hey Predict".': hands-free on,
// only on charger off, and a Good to know note.
export default function AiVoiceTabletWakeWord() {
  return (
    <WhitePage title="Wake word" lead={'Say "Hey Predict".'}>
      <LavenderCard padding="none" className="gap-0 p-2">
        <SwitchRow label="Hands-free" defaultChecked />
        <Hairline />
        <SwitchRow label="Only on charger" />
      </LavenderCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
