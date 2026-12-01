import { GoodToKnow, Hairline, LavenderCard, SwitchRow, WhitePage } from "./parts"

export const title = "Notifications settings"

// Figma 915:6221: You > Notifications, "Choose what to hear about." Switches
// for report ready, daily brief and family alerts (on) and offers (off). (The
// app map shows this frame dimmed.)

const ROWS = [
  { label: "Report ready", on: true },
  { label: "Daily brief", on: true },
  { label: "Family alerts", on: true },
  { label: "Offers", on: false },
]

export default function NotificationsSettings() {
  return (
    <WhitePage title="Notifications" lead="Choose what to hear about.">
      <LavenderCard padding="none" className="p-2">
        {ROWS.map((row, index) => (
          <div key={row.label} className="contents">
            {index > 0 ? <Hairline /> : null}
            <SwitchRow label={row.label} defaultChecked={row.on} />
          </div>
        ))}
      </LavenderCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
