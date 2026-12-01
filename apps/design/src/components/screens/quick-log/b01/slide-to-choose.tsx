import { POD_MAIN, PodMenu, TodayScene } from "./parts"

export const title = "Slide to choose"

// Figma 1096:6230: the finger slides up the pod and Mood lights lavender under it.
export default function SlideToChoose() {
  return (
    <TodayScene today="soft" ask="open">
      <PodMenu top={POD_MAIN.top} rows={POD_MAIN.rows} selected="mood" />
    </TodayScene>
  )
}
