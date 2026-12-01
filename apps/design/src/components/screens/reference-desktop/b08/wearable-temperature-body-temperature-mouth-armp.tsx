import { Thermometer } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Wearable: Temperature / Body temperature (mouth, armpit, ear, forehead, unknown)"

const SITES = [
  { site: "Mouth", value: "36.8 C" },
  { site: "Armpit", value: "36.4 C" },
  { site: "Ear", value: "36.9 C" },
  { site: "Forehead", value: "36.6 C" },
  { site: "Unknown", value: "36.7 C" },
]

// Figma 903:19004: body temperature on desktop, "Where was it taken?", one row per site with its last reading.
export default function WearableTemperatureBodyTemperature() {
  return (
    <DesktopPage title="Body temperature" lead="Where was it taken?" aside={<GoodToKnow />}>
      <RowsCard rows={SITES.map(({ site, value }) => ({ icon: <Thermometer />, title: site, meta: value }))} />
    </DesktopPage>
  )
}
