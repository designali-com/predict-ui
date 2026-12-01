"use client"

import {
  DetailCard,
  DetailCardAction,
  DetailCardText,
  FloatingSheet,
  FloatingSheetHeader,
} from "@workspace/ui/predict/app/care"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function CareFloatingSheet() {
  return (
    <div className="relative h-[480px] w-[402px] max-w-full overflow-hidden rounded-[35px] bg-[linear-gradient(160deg,var(--lavender),var(--background)_70%)] font-app text-foreground ring-1 ring-foreground/10">
      <p className="p-8 text-2xl">Care</p>
      <FloatingSheet aria-label="Book a visit" className="bottom-[11px]">
        <FloatingSheetHeader title="Book a visit" />
        <DetailCard title="Thu, 3 Dec" action={<DetailCardAction>Change</DetailCardAction>}>
          <DetailCardText>10:30 with Dr. Mehta</DetailCardText>
        </DetailCard>
        <PredictButton block>Book</PredictButton>
      </FloatingSheet>
    </div>
  )
}
