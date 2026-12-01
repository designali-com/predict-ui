import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BloodPressureForm, MetricPage, PageSheet } from "./parts"

export const title = "Very high: check the number"

// Figma 1278:53951: a sheet over the blood pressure form asks whether 180/96 mmHg
// is what the cuff shows before it is saved: Yes, save it, or Change it.

export default function VeryHighCheckTheNumber() {
  return (
    <MetricPage
      tabs={false}
      top={143}
      overlay={
        <PageSheet top={577} title="180/96 mmHg. Is this what your cuff shows?" lead="Check the number before it is saved.">
          <PredictButton block>Yes, save it</PredictButton>
          <PredictButton variant="accent" block className="text-sm leading-5">
            Change it
          </PredictButton>
        </PageSheet>
      }
    >
      <BloodPressureForm swapped />
    </MetricPage>
  )
}
