import { DailyBriefCard, SavedToast, TodayScene } from "./parts"

export const title = "4 Saved"

// Figma 939:1771: back on Today after logging lunch: kept days dotted on the ring, the "Lunch saved" toast with Undo and Edit.
export default function Saved() {
  return (
    <TodayScene dial="kept" pills={false} today="brand" ask="rest">
      <DailyBriefCard />
      <SavedToast />
    </TodayScene>
  )
}
