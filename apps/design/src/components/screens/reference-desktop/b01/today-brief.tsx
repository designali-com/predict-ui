import { DesktopPage, GoodToKnow, LineCard } from "./parts"

export const title = "Today / Brief"

// Figma 903:10561: desktop daily brief, three things worth knowing as lavender cards, with the dock on Today.
export default function TodayBrief() {
  return (
    <DesktopPage title="Daily brief" lead="Three things worth knowing." dock="today" aside={<GoodToKnow />}>
      <LineCard title="Sleep was 40 min shorter" text="Compared with your 14-night average." />
      <LineCard title="HRV is steady" text="Within your usual range." />
      <LineCard title="Light day suggested" text="Keep effort easy today." />
    </DesktopPage>
  )
}
