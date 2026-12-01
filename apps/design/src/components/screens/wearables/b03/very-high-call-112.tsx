import { Shield } from "lucide-react"

import { HomePage, StateBody } from "./parts"

export const title = "Very high: call 112"

// Figma 1278:54048: a very high blood pressure reading (180/96 mmHg) is saved:
// call 112 if it is an emergency, or rest and measure again.

export default function VeryHighCall112() {
  return (
    <HomePage>
      <div role="alert">
        <StateBody
          top={225}
          width={303}
          textWidth={296}
          icon={<Shield strokeWidth={1.5} />}
          title="180/96 mmHg is saved"
          text="A reading like this can need care today. If this is an emergency, call 112. If you feel well, rest for a few minutes and measure again."
          primary="Call 112"
          secondary="Measure again"
        />
      </div>
    </HomePage>
  )
}
