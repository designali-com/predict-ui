import { Watch, Weight } from "lucide-react"

import { DoctorPage, RowsCard } from "./parts"

export const title = "Doctor: wearable data / Device status"

// Figma 903:23158: the doctor's view of Shivam K.'s devices, Apple Watch synced today and the home scale 2 days ago.
export default function DoctorWearableDataDeviceStatus() {
  return (
    <DoctorPage active="dashboard" title="Devices" lead="Shivam K.">
      <RowsCard
        rows={[
          { icon: <Watch />, title: "Apple Watch", meta: "Synced today" },
          { icon: <Weight />, title: "Home scale", meta: "Synced 2 days ago" },
        ]}
      />
    </DoctorPage>
  )
}
