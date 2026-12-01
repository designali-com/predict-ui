import { ReadingPage } from "./parts"

export const title = "Light sleep"

// Figma 915:4155: Light sleep from the wearable, 3.7 h, in your usual range. The 14-day line
// over the usual band, then Low 3.0, Average 3.6, High 4.4.

export default function LightSleep() {
  return (
    <ReadingPage
      title="Light sleep"
      value="3.7"
      unit="h"
      ys={[26.5, 30, 96.1, 12.4, 9.8, 96.1, 108.5, 19.5, 8, 112, 21.2, 30, 57.4, 35.3]}
      low="3.0"
      average="3.6"
      high="4.4"
    />
  )
}
