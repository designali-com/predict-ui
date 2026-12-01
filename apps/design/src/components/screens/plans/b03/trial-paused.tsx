import { HomePage, TrialCard } from "./parts"

export const title = "Trial paused"

// Figma 1278:60026: the Magnesium trial paused on 25 Nov, day 12 kept on the
// ring, with Resume and Stop the trial.

export default function TrialPaused() {
  return (
    <HomePage>
      <TrialCard
        title="Trial paused"
        description="Magnesium, day 12 is kept."
        day={12}
        of={28}
        status="Paused on 25 Nov"
        primary="Resume"
        secondary="Stop the trial"
        width={290}
      />
    </HomePage>
  )
}
