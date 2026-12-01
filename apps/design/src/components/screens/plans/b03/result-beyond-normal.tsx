import { HomePage, ResultCard } from "./parts"

export const title = "Result: beyond normal"

// Figma 1278:60197: the trial result where total sleep rose beyond usual
// (0.3 h more, likely 0.1 to 0.5 h); HRV not judged. Share, Keep or Stop.

export default function ResultBeyondNormal() {
  return (
    <HomePage>
      <ResultCard
        sleepRange="8.3 to 8.6 h"
        sleepStatus="Beyond usual"
        notes={[
          { title: "0.3 h more, likely 0.1 to 0.5 h", text: "More than your nights usually differ. It does not prove the cause." },
          { title: "24 of 28 days taken", text: "26 nights read, same watch. Nothing else recorded as changed." },
        ]}
      />
    </HomePage>
  )
}
