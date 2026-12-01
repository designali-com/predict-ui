import { SheetDialog } from "./parts"

export const title = "Wearable: Shared / Sheet: fix it"

// Figma 903:21979: "Fix this value" dialog over a dimmed page, Edit value or Remove, and Save.
export default function WearableSharedSheetFixIt() {
  return (
    <SheetDialog
      id="fix-value"
      title="Fix this value"
      text="Correct or remove it."
      options={[
        { title: "Edit value", text: "Change" },
        { title: "Remove", text: "Delete" },
      ]}
      action="Save"
    />
  )
}
