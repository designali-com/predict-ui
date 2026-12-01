import { BellIcon, FileTextIcon, ShieldIcon } from "lucide-react"

import { MeasureList, PlaceholderNote, WhitePage } from "./parts"

export const title = "Doctor dashboard / Doctor profile"

// Figma 903:9342: Dr. Mehta's profile: clinic, registration and notifications rows.
export default function DoctorDashboardDoctorProfile() {
  return (
    <WhitePage title="Profile" lead="Dr. Mehta" back={false}>
      <MeasureList
        rows={[
          { icon: <ShieldIcon />, title: "Clinic", meta: "Mehta Health" },
          { icon: <FileTextIcon />, title: "Registration", meta: "On file" },
          { icon: <BellIcon />, title: "Notifications", meta: "On" },
        ]}
      />
      <PlaceholderNote />
    </WhitePage>
  )
}
