import { CollectingGauge, StartCard, StartPage } from "./parts"

export const title = "Start / Learning period"

// Figma 903:285: Learning your normal, night 6 of 14: the gauge in a glass card
// collecting at 84% before the score starts.
export default function StartLearningPeriod() {
  return (
    <StartPage title="Learning your normal" lead="Night 6 of 14.">
      <StartCard className="top-[258px] h-[408px] items-center justify-center gap-[35px]">
        <CollectingGauge percent={84} />
        <p className="text-base leading-5 text-foreground">Collecting</p>
      </StartCard>
    </StartPage>
  )
}
