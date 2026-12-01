import { Watch } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TodayPage, TopCard, TopCardActions, TopCardHeader, TopCardText } from "./parts"

export const title = "Sync did not finish"

// Figma 1111:13316: Today after a failed sync: the server could not be reached, the
// readings are safe in Apple Health, and Try again.

export default function SyncDidNotFinish() {
  return (
    <TodayPage bodyTop={500} chips={{ muscle: [232, 560], twin: [47, 640] }}>
      <TopCard>
        <TopCardHeader icon={<Watch strokeWidth={1.5} />}>Sync did not finish</TopCardHeader>
        <TopCardText>
          Predict could not reach the server. Your readings are still in Apple Health. Predict will try again on its
          own.
        </TopCardText>
        <TopCardActions>
          <PredictButton size="md" block>
            Try again
          </PredictButton>
        </TopCardActions>
      </TopCard>
    </TodayPage>
  )
}
