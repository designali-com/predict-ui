import { DoctorScreen, GlassSheet, MainAction, SheetHeading } from "../b03/parts"
import { DraftPanel, VitaminB12DraftRow } from "./parts"

export const title = "Draft changed by someone else"

// Figma 1270:47831: the Vitamin B12 prescription draft, with the sheet "Draft changed": someone else changed it, nothing was saved, and "See the new draft".

export default function DraftChangedBySomeoneElse() {
  return (
    <DoctorScreen
      top={147}
      overlay={
        <GlassSheet label="Draft changed" height={231}>
          <SheetHeading
            title="Draft changed"
            lead="Someone changed this draft since you opened it. Nothing was saved. It has been reloaded."
          />
          <MainAction>See the new draft</MainAction>
        </GlassSheet>
      }
    >
      <DraftPanel item={<VitaminB12DraftRow />} allergies />
    </DoctorScreen>
  )
}
