import { Bell, FileText, Shield } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Doctor profile"

// Figma 915:11839: Dr. Mehta's profile: Clinic (Mehta Health), Registration
// (On file) and Notifications (On), then "Good to know".

export default function DoctorProfile() {
  return (
    <WhitePage title="Profile" lead="Dr. Mehta" back={false}>
      <MeasureList
        rows={[
          { icon: <Shield />, title: "Clinic", meta: "Mehta Health" },
          { icon: <FileText />, title: "Registration", meta: "On file" },
          { icon: <Bell />, title: "Notifications", meta: "On" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
