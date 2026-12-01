import { Actions, DesktopPage, GoodToKnow, RingCard } from "./parts"

export const title = "Predict White / Home: report ready"

// Figma 903:16196: home on desktop once the report is in, a Form ring at 76 marked "Report ready", View report and the dock.
export default function PredictWhiteHomeReportReady() {
  return (
    <DesktopPage
      title="Home"
      lead="Your report is ready"
      aside={<GoodToKnow>Placeholder values for design review.</GoodToKnow>}
      dock="today"
    >
      <RingCard value="76" label="Form" progress={0.76} status="Report ready" />
      <Actions primary="View report" />
    </DesktopPage>
  )
}
