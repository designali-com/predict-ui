import { TodayPage } from "./parts"

export const title = "One thing, done"

// Figma 1111:12618: Today with nothing over the ring: the body, the age chips and the
// daily brief with its one thing to do (Mark taken) above the dock.

export default function OneThingDone() {
  return (
    <TodayPage
      bodyTop={240}
      today="soft"
      chips={{ muscle: [232, 332], twin: [26, 422] }}
      briefTop={538}
      briefExtra={false}
      bottom="glow"
    />
  )
}
