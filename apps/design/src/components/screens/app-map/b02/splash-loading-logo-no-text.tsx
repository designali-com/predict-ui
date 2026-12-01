import { PredictMark } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"

export const title = "Splash / loading (logo, no text)"

// Figma 915:2722: the splash while the app loads: only the PREDICT mark, centred, no text.
export default function SplashLoadingLogoNoText() {
  return (
    <Screen>
      <div role="status" aria-label="Loading" className="flex flex-1 items-center justify-center">
        <PredictMark aria-hidden="true" className="h-[101px] w-[90px] text-brand dark:text-primary" />
      </div>
    </Screen>
  )
}
