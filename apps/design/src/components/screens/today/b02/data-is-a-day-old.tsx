import { Watch } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TodayPage, TopCard, TopCardActions, TopCardHeader, TopCardText } from "./parts"

export const title = "Data is a day old"

// Figma 1111:12883: Today when the Apple Watch has sent nothing since Sunday: the stale
// data card with Sync now and Open sources.

export default function DataIsADayOld() {
  return (
    <TodayPage>
      <TopCard>
        <TopCardHeader icon={<Watch strokeWidth={1.5} />}>No new readings from your Apple Watch</TopCardHeader>
        <TopCardText>Nothing since Sunday 22 Nov. Keep your Apple Watch near your phone, then sync.</TopCardText>
        <TopCardActions>
          <PredictButton size="md" className="w-[151px]">
            Sync now
          </PredictButton>
          <PredictButton variant="accent" size="md" className="w-[139px]">
            Open sources
          </PredictButton>
        </TopCardActions>
      </TopCard>
    </TodayPage>
  )
}
