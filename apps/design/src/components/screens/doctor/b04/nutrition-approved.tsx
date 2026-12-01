import { DarkToast, DoctorScreen, MainAction, SoftAction } from "../b03/parts"
import { NutritionPanel } from "./parts"

export const title = "Nutrition approved"

// Figma 1270:49457: Rohan's nutrition and diet once approved: muscle gain approved by Dr. Rao, "Edit plan", "End the approved plan" and the toast "Approved. Rohan's plan will show your name."

export default function NutritionApproved() {
  return (
    <DoctorScreen
      top={147}
      overlay={
        <DarkToast className="top-[682px] min-h-[74px]">
          Approved. Rohan&rsquo;s plan will show your name.
        </DarkToast>
      }
    >
      <NutritionPanel
        status={{ title: "Muscle gain", text: "Approved by Dr. Rao (nutritionist), 25 Nov." }}
      >
        <MainAction>Edit plan</MainAction>
        <SoftAction>End the approved plan</SoftAction>
      </NutritionPanel>
    </DoctorScreen>
  )
}
