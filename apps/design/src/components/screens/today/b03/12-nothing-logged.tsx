import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TopCard, TopCardText } from "../b02/parts"
import { TintRow, TodayPage } from "./parts"

export const title = "12 Nothing logged"

// Figma 1207:7132: a past day with nothing logged: Friday, 13 November, lunch
// still open, no night from the Apple Watch, and you can add to the last seven days.

export default function NothingLogged() {
  return (
    <TodayPage bodyTop={568} bottom="fade">
      <TopCard>
        <div className="flex w-full items-center justify-between">
          <h2 className="text-[19px] leading-[1.25] font-medium whitespace-nowrap">Friday, 13 November</h2>
          <PredictButton variant="accent" size="sm" className="h-[38px] font-medium">
            Today
          </PredictButton>
        </div>
        <TintRow
          lead={
            <span
              aria-hidden
              className="size-9 shrink-0 rounded-full border-[1.5px] border-dashed border-brand dark:border-primary"
            />
          }
          title="Lunch"
        >
          Open
        </TintRow>
        <TintRow title="No night from your Apple Watch">Nothing arrived for this night.</TintRow>
        <TopCardText>Nothing logged on this day.</TopCardText>
        <TopCardText className="text-[13px]">You can add to the last seven days.</TopCardText>
      </TopCard>
    </TodayPage>
  )
}
