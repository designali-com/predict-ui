import { Bell, Hospital, IdCard } from "lucide-react"

import { DoctorPage, RowsCard } from "./parts"

export const title = "Doctor dashboard / Doctor profile"

// Figma 903:22684: Dr. Mehta's profile: clinic Mehta Health, registration on file, notifications on.
export default function DoctorDashboardDoctorProfile() {
  return (
    <DoctorPage active="profile" title="Profile" lead="Dr. Mehta">
      <RowsCard
        rows={[
          { icon: <Hospital />, title: "Clinic", meta: "Mehta Health" },
          { icon: <IdCard />, title: "Registration", meta: "On file" },
          { icon: <Bell />, title: "Notifications", meta: "On" },
        ]}
      />
    </DoctorPage>
  )
}
