import { CarePage, NotesCard } from "./parts"

export const title = "Parent or guardian"

// Figma 1282:63669: the under-18 card. Consent not agreed yet, what stays off,
// and "Ask an adult in Family".
export default function ParentOrGuardian() {
  return (
    <CarePage>
      <NotesCard
        top={156}
        title="Parent or guardian"
        description="For under 18"
        notes={[
          {
            title: "Not agreed yet",
            text: "An adult with their own Predict account has to agree before Predict takes your readings.",
          },
          { title: "What stays off", text: "Streak nudges, ranked challenges and scores." },
        ]}
        action="Ask an adult in Family"
      />
    </CarePage>
  )
}
