import { CardHead, MarkerList, TwinCard, TwinPage, type Marker } from "./parts"

export const title = "Heart and vessels markers"

// Figma 915:10651: the Heart and vessels system, 6 markers, with Vitamin D,
// Ferritin, HbA1c, TSH and HbA1c and their readings.
const MARKERS: Marker[] = [
  { name: "Vitamin D", reading: "31 ng/mL" },
  { name: "Ferritin", reading: "88 ng/mL" },
  { name: "HbA1c", reading: "5.3 %" },
  { name: "TSH", reading: "2.1 mIU/L" },
  { name: "HbA1c", reading: "5.3 %" },
]

export default function HeartAndVesselsMarkers() {
  return (
    <TwinPage header="back" contentClassName="pt-10">
      <TwinCard className="gap-10 px-[23px]">
        <div className="px-[7px]">
          <CardHead title="Heart and vessels" detail="6 markers" />
        </div>
        <MarkerList markers={MARKERS} />
      </TwinCard>
    </TwinPage>
  )
}
