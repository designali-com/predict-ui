import { CardHead, MarkerList, PanelScene, TwinCard, type Marker } from "./parts"

export const title = "iPhone 18 Pro - 180"

// Figma 903:3016: the Heart and vessels system on Twin, 6 markers: Vitamin D,
// Ferritin, HbA1c, TSH and HbA1c with their readings.
const MARKERS: Marker[] = [
  { name: "Vitamin D", reading: "31 ng/mL" },
  { name: "Ferritin", reading: "88 ng/mL" },
  { name: "HbA1c", reading: "5.3 %" },
  { name: "TSH", reading: "2.1 mIU/L" },
  { name: "HbA1c", reading: "5.3 %" },
]

export default function IPhone18Pro180() {
  return (
    <PanelScene>
      <TwinCard className="absolute top-[151px] left-1/2 min-h-[463px] -translate-x-1/2 gap-10 px-[23px]">
        <div className="px-[7px]">
          <CardHead title="Heart and vessels" detail="6 markers" />
        </div>
        <MarkerList markers={MARKERS} />
      </TwinCard>
    </PanelScene>
  )
}
