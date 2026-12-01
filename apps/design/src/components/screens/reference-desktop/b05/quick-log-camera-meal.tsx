import { ActionRow, DesktopPage, GoodToKnow, PrimaryAction, SplitLayout, TextCard } from "./parts"

export const title = "Quick log / Camera: meal"

// Figma 903:14518: "We found", the photo estimate: dal, roti and curd, then Save meal.
export default function QuickLogCameraMeal() {
  return (
    <DesktopPage>
      <SplitLayout
        title="We found"
        lead="Check the estimate."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <TextCard title="Dal">1 bowl, 180 kcal</TextCard>
        <TextCard title="Roti">2, 240 kcal</TextCard>
        <TextCard title="Curd">1 cup, 100 kcal</TextCard>
        <ActionRow>
          <PrimaryAction>Save meal</PrimaryAction>
        </ActionRow>
      </SplitLayout>
    </DesktopPage>
  )
}
