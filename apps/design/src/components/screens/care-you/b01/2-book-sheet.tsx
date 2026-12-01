"use client"

import { DetailCard, DetailCardAction, DetailCardText } from "@workspace/ui/predict/app/care"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BookSheet, CareNote, CareScene, CareTeamCard, SheetSelect } from "./parts"

export const title = "2 Book sheet"

// Figma 1281:60999: the Book a visit sheet over Care team: the next free time with Dr. Mehta, what it is about, the price and the refund rules.
export default function BookSheetScreen() {
  return (
    <CareScene dock={false}>
      <CareTeamCard />
      <BookSheet top={347}>
        <DetailCard
          title="Thu, 3 Dec, 10:30 am"
          action={<DetailCardAction className="end-1 top-1 w-[76px] text-[15px]">Change</DetailCardAction>}
          className="p-[18px]"
        >
          <DetailCardText>Dr. Mehta, Physician, Mehta Health. Video visit. Next free time.</DetailCardText>
        </DetailCard>
        <SheetSelect
          label="What the visit is about"
          defaultValue="ldl"
          options={[
            { value: "ldl", label: "About: LDL in your 12 Nov report" },
            { value: "vitamin-d", label: "About: Vitamin D" },
            { value: "other", label: "About: something else" },
          ]}
        />
        <CareNote>Tell Dr. Mehta why, or leave it. It starts with what you were looking at.</CareNote>
        <div className="flex w-full items-center justify-between text-base leading-[1.25] text-foreground">
          <span>Total</span>
          <span className="font-medium">Rs 000</span>
        </div>
        <div className="w-full text-[13px] leading-[1.25]">
          <p className="text-subtle">Your clinic sets the price.</p>
          <p className="text-foreground">
            No refunds. A cancelled visit can be moved to another time. A visit the clinic cancels is moved too. An
            unused paid visit is lost when your account is deleted.
          </p>
        </div>
        <PredictButton block>Pay Rs 000</PredictButton>
      </BookSheet>
    </CareScene>
  )
}
