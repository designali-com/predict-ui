import { CardMethodsApart } from "@workspace/ui/predict/health/card-methods-apart"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { AddMorePage, RisingSheet, SecondaryButton, SheetNote } from "./parts"

export const title = "DXA"

// Figma 1278:54309: the DXA scan sheet over "Add more": body fat by three
// methods on their own lanes (clinic analyser 21 %, home scale 23 %, no DXA scan
// yet), never joined, and how to upload a scan.

export default function Dxa() {
  return (
    <AddMorePage>
      <RisingSheet top={113} title="DXA scan" description="A body composition scan by X-ray.">
        <CardMethodsApart state="three-methods" className="max-w-none shrink-0 rounded-[24px]" />
        <SheetNote title="How it gets here">
          Upload the printout. It shows in All metrics after that, apart from your home scale.
        </SheetNote>
        <PredictButton block>Upload a scan</PredictButton>
        <SecondaryButton>Close</SecondaryButton>
      </RisingSheet>
    </AddMorePage>
  )
}
