"use client"

import { HeartIcon, PillIcon, UserRoundIcon } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, SplitLayout } from "./parts"

export const title = "Plans / GLP-1 help"

// Figma 903:12096: GLP-1 help on desktop. Nausea tips, a missed dose and talking to the doctor, and a note.
export default function PlansGlp1Help() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Need help?"
        lead="Common questions."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <RowsCard
          label="Common questions"
          rows={[
            { icon: <HeartIcon />, title: "I feel nauseous", meta: "Tips" },
            { icon: <PillIcon />, title: "I missed a dose", meta: "Steps" },
            { icon: <UserRoundIcon />, title: "Talk to my doctor", meta: "Message" },
          ]}
        />
      </SplitLayout>
    </DesktopPage>
  )
}
