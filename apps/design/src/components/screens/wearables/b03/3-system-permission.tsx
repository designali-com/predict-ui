import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { ReadsPage, RisingSheet, SecondaryButton, SheetNote } from "./parts"

export const title = "3 System permission"

// Figma 1278:54975: step 3: the Apple Health permission sheet over "What Predict
// reads": three groups, each off until switched on, Allow selected or Don't allow.

export default function SystemPermission() {
  return (
    <ReadsPage>
      <RisingSheet top={347} title="Allow Predict to read?" description="Apple Health">
        <SheetNote title="Sleep and heart">Off until you switch them on</SheetNote>
        <SheetNote title="Breathing and activity">Off until you switch them on</SheetNote>
        <SheetNote title="Body, blood pressure and glucose">Off until you switch them on</SheetNote>
        <PredictButton block>Allow selected</PredictButton>
        <SecondaryButton>Don&apos;t allow</SecondaryButton>
      </RisingSheet>
    </ReadsPage>
  )
}
