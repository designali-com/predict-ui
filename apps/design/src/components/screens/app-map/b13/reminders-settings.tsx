import { GlassPanel, PanelHeading, SwitchRow, TodayScreen } from "./parts"

export const title = "Reminders settings"

// Figma 917:3720: a glass Reminders card over Today: "Choose when we nudge you."
// and four switches (Morning brief, Log a meal off, Evening wind-down, Weekly report).

const REMINDERS = [
  { label: "Morning brief", on: true },
  { label: "Log a meal", on: false },
  { label: "Evening wind-down", on: true },
  { label: "Weekly report", on: true },
]

export default function RemindersSettings() {
  return (
    <TodayScreen header="back" backdrop="fade">
      <GlassPanel className="top-[331px] left-[11px] h-[366px] w-[381px] items-center justify-between p-[30px]">
        <PanelHeading title="Reminders" text="Choose when we nudge you." />
        {REMINDERS.map((reminder) => (
          <SwitchRow key={reminder.label} label={reminder.label} defaultChecked={reminder.on} />
        ))}
      </GlassPanel>
    </TodayScreen>
  )
}
