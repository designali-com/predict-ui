import { HomePage, NotesCard } from "./parts"

export const title = "I feel unwell"

// Figma 1278:59577: record how you feel, then reach a person: log it, talk to
// Dr. Mehta, or call 112 in an emergency.

export default function IFeelUnwell() {
  return (
    <HomePage>
      <NotesCard
        title="I feel unwell"
        description="Record it, then reach a person"
        notes={[
          { title: "Log how you feel", text: "Nausea, pain or anything new goes in your record." },
          { title: "Talk to Dr. Mehta", text: "Predict does not advise on side effects." },
          { title: "If this is an emergency, call 112", text: "Opens the urgent page." },
        ]}
        primary="Talk to Dr. Mehta"
        secondary={["Log how I feel"]}
      />
    </HomePage>
  )
}
