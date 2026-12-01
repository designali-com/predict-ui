import { HomePage, NotesCard } from "./parts"

export const title = "Stopped early"

// Figma 1278:60117: the trial stopped at 12 of 28 days: no result (too few
// nights), the days stay in the record. Done or Start again.

export default function StoppedEarly() {
  return (
    <HomePage>
      <NotesCard
        title="Trial stopped"
        description="Magnesium, 12 of 28 days"
        notes={[
          { title: "No result", text: "12 nights are too few to tell a change from your usual nights." },
          { title: "Your days are kept", text: "They stay in your record." },
        ]}
        primary="Done"
        secondary={["Start again"]}
      />
    </HomePage>
  )
}
