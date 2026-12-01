import { Actions, DesktopPage, GoodToKnow, InfoCard, WideLayout } from "./parts"

export const title = "Twin / Report review"

// Figma 903:11610: check a read report before it is saved (name and date, 24 markers read, 1 needs a look).
export default function TwinReportReview() {
  return (
    <DesktopPage>
      <WideLayout
        title="Review your report"
        lead="Check before it is saved."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <InfoCard title="Name and date">Match your booking.</InfoCard>
        <InfoCard title="24 markers read">All values recognised.</InfoCard>
        <InfoCard title="1 needs a look">Unit unclear on ferritin.</InfoCard>
        <Actions primary="Looks right" />
      </WideLayout>
    </DesktopPage>
  )
}
