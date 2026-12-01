import { SheetDialog } from "./parts"

export const title = "Wearable: Shared / Sheet: how sure are we"

// Figma 903:22026: "How sure are we?" dialog over a dimmed page, source (watch, worn all night), coverage 92 % and Close.
export default function WearableSharedSheetHowSureAreWe() {
  return (
    <SheetDialog
      id="how-sure"
      title="How sure are we?"
      text="Confidence in this reading."
      cards={[
        { title: "Source", text: "Watch, worn all night" },
        { title: "Coverage", text: "92 %" },
      ]}
      action="Close"
    />
  )
}
