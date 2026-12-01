import { POD_MAIN, PodMenu, TodayScene } from "./parts"

export const title = "2 Pod open"

// Figma 939:1116: the glass log pod open over Today, Food (lunch, now) ringed as the likely log.
export default function PodOpen() {
  return (
    <TodayScene today="soft" ask="open">
      <PodMenu top={POD_MAIN.top} rows={POD_MAIN.rows} highlight="food" />
    </TodayScene>
  )
}
