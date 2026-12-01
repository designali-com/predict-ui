import { ActionRow, DesktopPage, GoodToKnow, PrimaryAction, SplitLayout, TextCard } from "./parts"

export const title = "Care and You / Book a test"

// Figma 903:13252: "Book a blood test", home collection or lab visit, then Choose.
export default function CareAndYouBookATest() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Book a blood test"
        lead="Home or lab."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <TextCard title="Home collection">From Rs 999, in 24 hours.</TextCard>
        <TextCard title="Lab visit">Walk in any day.</TextCard>
        <ActionRow>
          <PrimaryAction>Choose</PrimaryAction>
        </ActionRow>
      </SplitLayout>
    </DesktopPage>
  )
}
