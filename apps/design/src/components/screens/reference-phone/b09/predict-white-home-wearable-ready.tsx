import { RingHome } from "./parts"

export const title = "Predict White / Home: wearable ready"

// Figma 903:6119: Home with a wearable connected: Form 76 on the ring,
// "Ready", "Good to know", the dock on Home.
export default function PredictWhiteHomeWearableReady() {
  return <RingHome lead="Wearable connected" score={76} label="Form" status="Ready" />
}
