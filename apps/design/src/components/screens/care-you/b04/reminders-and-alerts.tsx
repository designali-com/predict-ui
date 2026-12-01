import { ListRow } from "@workspace/ui/predict/app/list-row"

import { ReminderToggles, ToggleRow, YouCard, YouGroupLabel, YouPage } from "./parts"

export const title = "Reminders and alerts"

// Figma 1282:65831: Reminders and alerts: timed reminders, alert switches, quiet hours and letting urgent alerts through.

export default function RemindersAndAlerts() {
  return (
    <YouPage>
      <YouCard title="Reminders and alerts" description="Choose when Predict reminds you.">
        <ReminderToggles />
        <div role="group" aria-label="Alerts" className="flex w-full flex-col gap-3">
          <YouGroupLabel>Alerts</YouGroupLabel>
          <ToggleRow title="Report ready" defaultChecked />
          <ToggleRow title="Visits and tests" defaultChecked />
          <ToggleRow title="Offers" />
          <ListRow title="Quiet hours" meta="10 pm to 7 am" dense className="px-3 py-0.5" />
          <ToggleRow title="Let urgent alerts through" defaultChecked />
        </div>
        <p className="ps-1 pt-3 text-xs leading-[1.25] font-medium text-subtle">
          Everything waits for these hours, alerts about relatives too. Tap to change them.
        </p>
      </YouCard>
    </YouPage>
  )
}
