import { GoodToKnow, StageList, WhitePage } from "./parts"

export const title = "Wearable: Sleep / Sleep stages"

// Figma 903:7542: Sleep stages last night. Deep 1 h 24 m, REM 1 h 48 m and
// Light 3 h 40 m all Normal, Awake 20 m Low, and a Good to know note.
export default function WearableSleepSleepStages() {
  return (
    <WhitePage title="Sleep stages" lead="Last night">
      <StageList
        stages={[
          { name: "Deep", time: "1 h 24 m", status: "Normal" },
          { name: "REM", time: "1 h 48 m", status: "Normal" },
          { name: "Light", time: "3 h 40 m", status: "Normal" },
          { name: "Awake", time: "20 m", status: "Low" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
