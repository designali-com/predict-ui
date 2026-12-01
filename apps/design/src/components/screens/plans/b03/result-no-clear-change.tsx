import { HomePage, ResultCard } from "./parts"

export const title = "Result: no clear change"

// Figma 1278:60292: the trial result with no clear change in total sleep
// (0.1 h more, within how nights differ anyway); HRV not judged.

export default function ResultNoClearChange() {
  return (
    <HomePage>
      <ResultCard
        sleepRange="8.3 to 8.4 h"
        sleepStatus="No clear change"
        notes={[
          {
            title: "0.1 h more, likely 0.1 less to 0.3 more",
            text: "Your nights differ this much anyway. This trial could have seen 0.4 h or more.",
          },
          { title: "25 of 28 days taken", text: "27 nights read, same watch. Nothing else recorded as changed." },
        ]}
      />
    </HomePage>
  )
}
