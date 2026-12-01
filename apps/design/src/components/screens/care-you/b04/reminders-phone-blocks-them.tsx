import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { ReminderToggles, YouCard, YouPage } from "./parts"

export const title = "Reminders: phone blocks them"

// Figma 1282:65715: Reminders when the phone blocks notifications: a card to open phone settings, and the reminders greyed out.

export default function RemindersPhoneBlocksThem() {
  return (
    <YouPage>
      <YouCard>
        <p role="status" className="w-[285px] text-[15px] leading-[1.25] text-foreground">
          Your phone blocks Predict notifications. Your choices are saved and start when you allow them.
        </p>
        <PredictButton block>Open phone settings</PredictButton>
      </YouCard>
      <YouCard title="Reminders and alerts" description="Choose when Predict reminds you.">
        <ReminderToggles blocked />
      </YouCard>
    </YouPage>
  )
}
