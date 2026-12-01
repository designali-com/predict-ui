import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { WordsList, YouCard, YouPage } from "./parts"

export const title = "Export"

// Figma 1282:65292: Download your data: what the file holds, group by group, what is not in it, and "Download my data".

const CONTENTS: [string, ...string[]][] = [
  ["You", "Profile, contact details, addresses, sign-in methods, consents, guardian approvals, who opened your record."],
  ["Reports", "Every report and its document, blood test results."],
  ["Health record", "Device readings, prescriptions, medicine allergies, health background, GLP-1 entries."],
  ["Logs", "Meals, drinks, food preferences, goals, doses, symptoms, mood, check-ins, workouts."],
  ["Photos and recordings", "Meal photos, label photos, voice recordings."],
  ["From Predict", "Scores, plans, summaries, trials, streaks, modes, Predict AI chats."],
  ["Care", "Visits, blood orders, messages with your clinic."],
  ["Family and devices", "Sharing, messages, voice alerts, location, SOS history, connected devices."],
  ["Not in it", "Passwords, sign-in keys, other people's health data."],
]

export default function Export() {
  return (
    <YouPage>
      <YouCard title="Download your data" description="Everything Predict holds about you.">
        <WordsList label="What your file holds" items={CONTENTS} />
        <PredictButton className="w-[290px]">Download my data</PredictButton>
      </YouCard>
    </YouPage>
  )
}
