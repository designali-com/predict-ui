import { Actions, DesktopPage, GoodToKnow, InfoCard, WideLayout } from "./parts"

export const title = "Twin / Report context"

// Figma 903:11667: context that may affect a report's results (fasting, illness, supplements), Save context.
export default function TwinReportContext() {
  return (
    <DesktopPage>
      <WideLayout
        title="Context for this report"
        lead="Anything that may affect results."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <InfoCard title="Fasting">Yes, 12 hours.</InfoCard>
        <InfoCard title="Recent illness">None.</InfoCard>
        <InfoCard title="Supplements">Vitamin D.</InfoCard>
        <Actions primary="Save context" />
      </WideLayout>
    </DesktopPage>
  )
}
