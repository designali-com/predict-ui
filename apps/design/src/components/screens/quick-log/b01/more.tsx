import { POD_MORE, PodMenu, TodayScene } from "./parts"

export const title = "More"

// Figma 1096:6354: the pod's second page after More: Symptom, Reading, Drink and Dose (due today), with Back.
export default function More() {
  return (
    <TodayScene today="soft" ask="open">
      <PodMenu top={POD_MORE.top} rows={POD_MORE.rows} highlight="back" bordered />
    </TodayScene>
  )
}
