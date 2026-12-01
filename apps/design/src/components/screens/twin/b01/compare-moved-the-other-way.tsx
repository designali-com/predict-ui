import { PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { NoteCard, ThenNowCard, TwinPage } from "./parts"

export const title = "Compare: moved the other way"

// Figma 1211:10942: the compare when the marker fell. Vitamin D 31 in Jun (in
// range) to 18 in Nov (below), down 13 ng/mL; what was logged in between, and a
// next step: test again and ask Dr. Mehta.
export default function CompareMovedTheOtherWay() {
  return (
    <Screen>
      <TwinPage>
        <ThenNowCard
          bordered
          then={{ label: "Then, Jun 2026", value: "31", note: "In your lab’s range, 30 to 100" }}
          now={{ label: "Now, Nov 2026", value: "18", note: "Below your lab’s range, 30 to 100" }}
          change="Down 13 ng/mL between two tests"
        />
        <NoteCard title="What you logged in between" text="Vitamin D, prescribed." />
        <NoteCard
          title="Next step"
          text="Worth testing again. One value below range is a reason to check, not a finding."
        >
          <PredictButton block>Ask Dr. Mehta about Vitamin D</PredictButton>
        </NoteCard>
      </TwinPage>
    </Screen>
  )
}
