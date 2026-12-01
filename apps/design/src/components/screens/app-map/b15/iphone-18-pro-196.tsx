import { ChangeCard } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyPage } from "./parts"

export const title = "iPhone 18 Pro - 196"

// Figma 917:1332: recent changes for Mum over the last 7 days: sleep dropped
// (three short nights) and steps up (walks resumed).

export default function IPhone18Pro196() {
  return (
    <FamilyPage>
      <FamilyCard title="Recent changes" detail="For Mum, last 7 days.">
        <div role="list" aria-label="Recent changes for Mum" className="flex flex-col gap-3.5">
          <ChangeCard title="Sleep dropped" className="py-[18px] [&>p:last-child]:text-sm">
            Three short nights.
          </ChangeCard>
          <ChangeCard title="Steps up" className="py-[18px] [&>p:last-child]:text-sm">
            Walks resumed.
          </ChangeCard>
        </div>
      </FamilyCard>
    </FamilyPage>
  )
}
