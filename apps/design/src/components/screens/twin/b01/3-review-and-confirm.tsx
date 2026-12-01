import { Screen } from "../../screen"
import { TwinPage } from "./parts"
import { ReviewCard } from "./review-card"

export const title = "3 Review and confirm"

// Figma 955:1163: the report read back before saving. Name and date match, 24
// markers read with 23 clear, ferritin's unit to fix, optional context, Confirm.
export default function ReviewAndConfirm() {
  return (
    <Screen>
      <TwinPage>
        <ReviewCard />
      </TwinPage>
    </Screen>
  )
}
