import { FactSheet } from "./parts"

export const title = "Sheet: source comparison"

// Figma 915:7289: Compare sources, a sheet over the darkened metric page with
// what each device read (Apple Watch 58 bpm, home scale 61 bpm) and Use watch.
export default function SheetSourceComparison() {
  return (
    <FactSheet
      title="Compare sources"
      description="Which device said what."
      facts={[
        { title: "Apple Watch", text: "58 bpm" },
        { title: "Home scale", text: "61 bpm" },
      ]}
      action="Use watch"
    />
  )
}
