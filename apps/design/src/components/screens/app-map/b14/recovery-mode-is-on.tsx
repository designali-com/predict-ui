import { Dimmed, RecoveryScreen } from "./parts"

export const title = "Recovery mode is on"

// Figma 917:3465: Recovery mode is on: the shield over the week on the ring,
// "We have lightened today's targets." and Back to Today. Figma shows the frame
// at 40%.
export default function RecoveryModeIsOn() {
  return (
    <Dimmed>
      <RecoveryScreen />
    </Dimmed>
  )
}
