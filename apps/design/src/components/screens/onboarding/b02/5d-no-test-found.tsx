import { TextLink } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TodayCardText, TodayCardTitle, TodayPage } from "./parts"

export const title = "5d No test found"

// Figma 1011:2608: Today when no test was found under the person's details: add a report or book a test.
export default function NoTestFound() {
  return (
    <TodayPage chipsTop={352} cardTop={498}>
      <TodayCardTitle>No test found yet</TodayCardTitle>
      <TodayCardText>
        We looked under your number, name and birth date. Add a report you have, or book a test.
      </TodayCardText>
      <PredictButton variant="accent" size="md" className="w-[247px]">
        Add a report
      </PredictButton>
      <PredictButton variant="on-dark" size="md" className="w-[247px]">
        Book a test
      </PredictButton>
      <TextLink className="text-sm text-white opacity-92 dark:text-white">Check my details</TextLink>
    </TodayPage>
  )
}
