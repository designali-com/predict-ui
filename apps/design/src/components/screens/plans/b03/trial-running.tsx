import { HomePage, TrialCard } from "./parts"

export const title = "Trial running"

// Figma 1278:59765: the Magnesium trial in progress, day 12 of 28 on the ring,
// not marked today, with Mark taken today and Pause or stop.

export default function TrialRunning() {
  return (
    <HomePage>
      <TrialCard
        title="Trial in progress"
        description="Magnesium, day 12 of 28."
        day={12}
        of={28}
        status="Not marked today"
        primary="Mark taken today"
        secondary="Pause or stop"
        width={296}
      />
    </HomePage>
  )
}
