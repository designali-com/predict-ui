import { Heart } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TodayPage, TopCard, TopCardActions, TopCardHeader, TopCardText } from "./parts"

export const title = "Welcome back"

// Figma 1111:13428: Today on return after time away: history is safe, the watch has
// synced, and one easy thing to start with (Log a meal / Not now).

export default function WelcomeBack() {
  return (
    <TodayPage chips={{ muscle: [232, 560], twin: [47, 640] }}>
      <TopCard>
        <TopCardHeader icon={<Heart className="fill-current" strokeWidth={1.5} />}>Welcome back, Rohan</TopCardHeader>
        <TopCardText>Your history is safe and your watch has synced. One easy thing to start: log a meal.</TopCardText>
        <TopCardActions>
          <PredictButton size="md" className="w-[149px]">
            Log a meal
          </PredictButton>
          <PredictButton variant="accent" size="md" className="w-[141px]">
            Not now
          </PredictButton>
        </TopCardActions>
      </TopCard>
    </TodayPage>
  )
}
