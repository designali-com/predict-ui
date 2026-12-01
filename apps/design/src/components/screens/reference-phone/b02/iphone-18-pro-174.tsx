import { CardHead, MarkerList, TwinCard, TwinPage, type Marker } from "./parts"

export const title = "iPhone 18 Pro - 174"

// Figma 903:3228: all 24 markers in one card that runs under the dock:
// Vitamin D, Ferritin, HbA1c, TSH, Creatinine, then again.
const FIRST: Marker[] = [
  { name: "Vitamin D", reading: "31 ng/mL" },
  { name: "Ferritin", reading: "88 ng/mL" },
  { name: "HbA1c", reading: "5.3 %" },
  { name: "TSH", reading: "2.1 mIU/L" },
  { name: "Creatinine", reading: "0.9 mg/dL" },
]

export default function IPhone18Pro174() {
  return (
    <TwinPage header="back" contentClassName="pt-10">
      <TwinCard>
        <CardHead title="All markers" detail="24 markers" open="Open all markers" />
        <MarkerList markers={[...FIRST, ...FIRST]} />
      </TwinCard>
    </TwinPage>
  )
}
