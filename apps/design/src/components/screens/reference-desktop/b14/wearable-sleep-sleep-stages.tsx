import { DesktopPage, GoodToKnow, PLACEHOLDER, StagesCard } from "./parts"

export const title = "Wearable: Sleep / Sleep stages"

const STAGES = [
  { name: "Deep", time: "1 h 24 m", status: "Normal" },
  { name: "REM", time: "1 h 48 m", status: "Normal" },
  { name: "Light", time: "3 h 40 m", status: "Normal" },
  { name: "Awake", time: "20 m", status: "Low" },
]

// Figma 903:19290: last night's sleep stages on desktop, Deep / REM / Light / Awake with their times and status chips, and "Good to know".
export default function WearableSleepSleepStages() {
  return (
    <DesktopPage title="Sleep stages" lead="Last night" aside={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
      <StagesCard stages={STAGES} />
    </DesktopPage>
  )
}
