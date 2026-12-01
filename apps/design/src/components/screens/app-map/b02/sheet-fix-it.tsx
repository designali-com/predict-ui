import { PredictButton } from "@workspace/ui/predict/app"

import { SheetOption, SheetPage } from "./parts"

export const title = "Sheet: fix it"

// Figma 915:7404: a sheet over the dimmed page to fix a value: edit it or remove it, then save.
export default function SheetFixIt() {
  return (
    <SheetPage title="Fix this value" description="Correct or remove it.">
      <SheetOption title="Edit value" text="Change" />
      <SheetOption title="Remove" text="Delete" />
      <PredictButton block>Save</PredictButton>
    </SheetPage>
  )
}
