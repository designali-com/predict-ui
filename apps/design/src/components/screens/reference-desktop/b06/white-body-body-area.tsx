import { Droplet } from "lucide-react"

import { DesktopShell, ListCard, PageHeading, TwoColumn } from "./parts"

export const title = "White: Body / Body area"

// Figma 903:17873: the heart and vessels area with its blood markers (LDL, HDL, triglycerides).
export default function WhiteBodyBodyArea() {
  return (
    <DesktopShell>
      <PageHeading title="Heart and vessels" lead="4 markers" />
      <TwoColumn>
        <ListCard
          items={[
            { icon: <Droplet />, title: "LDL", meta: "102 mg/dL" },
            { icon: <Droplet />, title: "HDL", meta: "54 mg/dL" },
            { icon: <Droplet />, title: "Triglycerides", meta: "118 mg/dL" },
          ]}
        />
      </TwoColumn>
    </DesktopShell>
  )
}
