import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TopCard, TopCardActions, TopCardText } from "../b02/parts"
import { LetterTile, TodayPage } from "./parts"

export const title = "Reviewed by your doctor"

// Figma 1207:7006: Today after the doctor read the report: "Reviewed by Dr. Mehta,
// 25 Nov", what is waiting, the next step and reminder, and See the report.

export default function ReviewedByYourDoctor() {
  return (
    <TodayPage bodyTop={568} bottom="fade">
      <TopCard>
        <div className="flex w-full items-center gap-2.5">
          <LetterTile>M</LetterTile>
          <h2 className="min-w-0 flex-1 text-lg leading-[1.25] font-medium">Reviewed by Dr. Mehta, 25 Nov</h2>
        </div>
        <TopCardText className="w-[280px] self-start">
          Dr. Mehta, Physician, Mehta Health, Reg. no. 000000, read your 12 Nov report on 25 Nov. Ferritin is
          waiting, its unit is unclear. Next step: Ask Dr. Mehta about LDL, Thu 3 Dec. Reminder: Retest Vitamin D in
          March. This shows it was read. It is not a statement that all is well.
        </TopCardText>
        <TopCardActions>
          <PredictButton size="md" block>
            See the report
          </PredictButton>
        </TopCardActions>
      </TopCard>
    </TodayPage>
  )
}
