import { DarkToast, DoctorScreen, HomePanels } from "./parts"

export const title = "Remove patient: done"

// Figma 1270:45382: Home after removing Rohan: All patients, Urgent tasks, My patients, and the toast "Rohan K. removed. Your access has ended."

export default function RemovePatientDone() {
  return (
    <DoctorScreen
      greeting
      top={145}
      overlay={<DarkToast className="top-[699px] min-h-[57px]">Rohan K. removed. Your access has ended.</DarkToast>}
    >
      <HomePanels />
    </DoctorScreen>
  )
}
