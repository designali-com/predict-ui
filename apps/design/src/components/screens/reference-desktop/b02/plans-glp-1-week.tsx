import { DesktopPage, GoodToKnow, SplitLayout, TextCard } from "./parts"

export const title = "Plans / GLP-1 week"

// Figma 903:12041: week 2 of GLP-1 treatment on desktop. Protein, hydration and strength cards, and a note.
export default function PlansGlp1Week() {
  return (
    <DesktopPage>
      <SplitLayout
        title="This week"
        lead="Week 2 of treatment."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <TextCard title="Protein goal">Aim for 1.2 g per kg.</TextCard>
        <TextCard title="Hydration">Drink steadily through the day.</TextCard>
        <TextCard title="Strength">Two short sessions.</TextCard>
      </SplitLayout>
    </DesktopPage>
  )
}
