import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BodyCard, BodyCardText, BodyCardTitle, TodayPage } from "./parts"

export const title = "Server error"

// Figma 1207:6714: Today when the server does not answer: "Today did not load",
// logs stay on the phone, and Try again.

export default function ServerError() {
  return (
    <TodayPage chips={{ muscle: [230, 422], twin: [26, 512] }}>
      <BodyCard className="top-[595px]" role="alert">
        <BodyCardTitle>Today did not load</BodyCardTitle>
        <BodyCardText>The server did not answer. What you log stays on this phone until it does.</BodyCardText>
        <PredictButton variant="accent" size="md" block>
          Try again
        </PredictButton>
      </BodyCard>
    </TodayPage>
  )
}
