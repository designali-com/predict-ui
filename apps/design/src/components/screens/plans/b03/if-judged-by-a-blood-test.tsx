import { HomePage, NotesCard } from "./parts"

export const title = "If judged by a blood test"

// Figma 1280:60745: a Vitamin D trial judged by two blood tests over 90 days:
// the first test (31 ng/mL), the second in March, and only if not prescribed.

export default function IfJudgedByABloodTest() {
  return (
    <HomePage>
      <NotesCard
        title="Vitamin D trial"
        description="90 days, judged by two blood tests"
        notes={[
          { title: "First test, 31 ng/mL", text: "Your 12 Nov report, Apollo Diagnostics. Same lab next time." },
          { title: "Second test, March", text: "90 days taken, then a test. One test cannot show a change." },
          { title: "Only if no doctor prescribed it", text: "A prescribed Vitamin D is left out of trials." },
        ]}
        primary="Book the second test"
      />
    </HomePage>
  )
}
