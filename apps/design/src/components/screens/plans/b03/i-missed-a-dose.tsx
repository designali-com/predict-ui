import { HomePage, NotesCard } from "./parts"

export const title = "I missed a dose"

// Figma 1278:59678: record a missed dose (Sunday, not taken), check the
// leaflet for what to do next, or ask Dr. Mehta or a pharmacist.

export default function IMissedADose() {
  return (
    <HomePage>
      <NotesCard
        title="I missed a dose"
        description="Record it, then ask"
        notes={[
          { title: "Record it", text: "Sunday is marked as not taken." },
          { title: "What to do next", text: "Your medicine’s leaflet says, and it differs between medicines." },
          { title: "Not sure?", text: "Ask Dr. Mehta or your pharmacist." },
        ]}
        primary="Mark as not taken"
        secondary={["Talk to my doctor"]}
      />
    </HomePage>
  )
}
