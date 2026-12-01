import { DesktopPage, GoodToKnow, SplitLayout, SwitchesCard } from "./parts"

export const title = "Family / Silence"

// Figma 903:12808: "Quiet hours", pausing alerts about Mum with night and weekend switches.
export default function FamilySilence() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Quiet hours"
        lead="Pause alerts about Mum."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <SwitchesCard
          label="Quiet hours"
          items={[
            { label: "Night alerts", defaultChecked: false },
            { label: "Weekend alerts", defaultChecked: true },
          ]}
        />
      </SplitLayout>
    </DesktopPage>
  )
}
