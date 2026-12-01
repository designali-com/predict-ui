import { POD_MAIN, PodMenu, TodayScene } from "./parts"

export const title = "Opening, light in the edge"

// Figma 1096:6106: the pod opening out of the PREDICT button, light catching its glass edge.
export default function OpeningLightInTheEdge() {
  return (
    <TodayScene today="soft" ask="open">
      <PodMenu top={POD_MAIN.top} rows={POD_MAIN.rows} />
    </TodayScene>
  )
}
