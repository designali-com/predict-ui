import { FactSheet } from "./parts"

export const title = "Sheet: how sure are we"

// Figma 915:7363: How sure are we?, a sheet over the darkened metric page with
// the source of the reading and its coverage, and Close.
export default function SheetHowSureAreWe() {
  return (
    <FactSheet
      title="How sure are we?"
      description="Confidence in this reading."
      facts={[
        { title: "Source", text: "Watch, worn all night" },
        { title: "Coverage", text: "92 %" },
      ]}
      action="Close"
    />
  )
}
