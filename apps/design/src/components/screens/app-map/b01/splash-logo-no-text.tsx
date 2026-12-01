import { PredictMark } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"

export const title = "Splash (logo, no text)"

// Figma 915:2474: the splash. A plain page with the PREDICT mark, 90 × 101, in
// the middle and no words.
export default function SplashLogoNoText() {
  return (
    <Screen className="items-center justify-center">
      <span role="img" aria-label="PREDICT" className="text-brand dark:text-primary">
        <PredictMark width={90} height={101} />
      </span>
    </Screen>
  )
}
