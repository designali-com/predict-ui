import { PredictButton } from "@workspace/ui/predict/app"

import { SummaryCard } from "../../app-map/b05/parts"
import { DimSheetPage } from "./parts"

export const title = "Doctor dashboard / Remove patient"

// Figma 903:9290: a sheet over the dimmed dashboard asks to remove Shivam K.; access ends today.
export default function DoctorDashboardRemovePatient() {
  return (
    <DimSheetPage top={529} title="Remove this patient?" description="They keep their own data.">
      <SummaryCard title="Shivam K." detail="Access ends today." />
      <PredictButton variant="primary" block>
        Remove
      </PredictButton>
      <PredictButton variant="accent" block>
        Cancel
      </PredictButton>
    </DimSheetPage>
  )
}
