import { ListGroup, ShareSwitch } from "@workspace/ui/predict/app"
import { DesktopPage, GoodToKnow, ListCard, WideLayout } from "./parts"

export const title = "Today / Reminders"

// Figma 903:11048: reminder switches (morning brief, log a meal off, wind-down, weekly report).
const REMINDERS = [
  { label: "Morning brief", on: true },
  { label: "Log a meal", on: false },
  { label: "Evening wind-down", on: true },
  { label: "Weekly report", on: true },
]

export default function TodayReminders() {
  return (
    <DesktopPage>
      <WideLayout
        title="Reminders"
        lead="Choose when we nudge you."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <ListCard>
          <ListGroup divided>
            {REMINDERS.map((reminder) => (
              <div key={reminder.label} role="listitem" className="px-3 py-1.5">
                <ShareSwitch label={reminder.label} defaultChecked={reminder.on} />
              </div>
            ))}
          </ListGroup>
        </ListCard>
      </WideLayout>
    </DesktopPage>
  )
}
