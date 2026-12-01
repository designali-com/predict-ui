import { HomePage, NotesCard } from "./parts"

export const title = "Result: not enough data"

// Figma 1278:60401: the trial ended with no result yet: only 14 of 28 nights
// were read. The days are kept. Run it again or Done.

export function TrialEndedCard() {
  return (
    <NotesCard
      title="Trial ended"
      description="Magnesium, 28 days"
      notes={[
        { title: "No result yet", text: "14 of 28 nights were read. Your watch was off for the rest." },
        { title: "Your days are kept", text: "They stay in your record." },
      ]}
      primary="Run it again"
      secondary={["Done"]}
    />
  )
}

export default function ResultNotEnoughData() {
  return (
    <HomePage>
      <TrialEndedCard />
    </HomePage>
  )
}
