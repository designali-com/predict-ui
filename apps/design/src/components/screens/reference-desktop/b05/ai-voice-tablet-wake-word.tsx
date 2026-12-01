import { DesktopPage, GoodToKnow, SplitLayout, SwitchesCard } from "./parts"

export const title = "AI, voice, tablet / Wake word"

// Figma 903:14140: "Wake word" settings: hands-free on, only on charger off.
export default function AiVoiceTabletWakeWord() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Wake word"
        lead={'Say "Hey Predict".'}
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <SwitchesCard
          label="Wake word"
          items={[
            { label: "Hands-free", defaultChecked: true },
            { label: "Only on charger", defaultChecked: false },
          ]}
        />
      </SplitLayout>
    </DesktopPage>
  )
}
