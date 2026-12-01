import { Actions, DesktopPage, FactCard, GoodToKnow } from "./parts"

export const title = "White: First run / Report"

// Figma 903:17683: the first report on desktop, Nov 2026, 24 markers (21 in range), 3 to watch, and See result.
export default function WhiteFirstRunReport() {
  return (
    <DesktopPage title="Your report" lead="Nov 2026" aside={<GoodToKnow />}>
      <FactCard title="24 markers" text="21 in range" />
      <FactCard title="3 to watch" text="Vitamin D, ferritin, LDL" />
      <Actions primary="See result" />
    </DesktopPage>
  )
}
