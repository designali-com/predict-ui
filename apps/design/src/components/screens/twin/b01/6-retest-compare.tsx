import { Screen } from "../../screen"
import { NoteCard, ThenNowCard, TwinPage } from "./parts"

export const title = "6 Retest compare"

// Figma 1211:10077: Vitamin D then and now, same lab, method and unit: 18 in
// Jun (below range) to 31 in Nov (in range), up 13 ng/mL. What was checked
// before comparing, and what was logged in between.
export default function RetestCompare() {
  return (
    <Screen>
      <TwinPage>
        <ThenNowCard
          then={{ label: "Then, Jun 2026", value: "18", note: "Below your lab’s range, 30 to 100" }}
          now={{ label: "Now, Nov 2026", value: "31", note: "In your lab’s range, 30 to 100" }}
          change="Up 13 ng/mL between two tests"
        />
        <NoteCard
          title="Checked before comparing"
          text="Apollo Diagnostics, same method, ng/mL. Fasting stated for Nov only."
        />
        <NoteCard title="What you logged in between" text="Vitamin D, prescribed." />
      </TwinPage>
    </Screen>
  )
}
