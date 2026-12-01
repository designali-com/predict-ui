import { SheetDialog } from "./parts"

export const title = "Wearable: Shared / Sheet: source comparison"

// Figma 903:21885: "Compare sources" dialog over a dimmed page, Apple Watch 58 bpm against Home scale 61 bpm, and Use watch.
export default function WearableSharedSheetSourceComparison() {
  return (
    <SheetDialog
      id="compare-sources"
      title="Compare sources"
      text="Which device said what."
      options={[
        { title: "Apple Watch", text: "58 bpm" },
        { title: "Home scale", text: "61 bpm" },
      ]}
      action="Use watch"
    />
  )
}
