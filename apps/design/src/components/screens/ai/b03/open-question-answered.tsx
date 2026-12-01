import { AiHistoryButton, AiHomeActions, AiOrb, AiPill, AiScreen } from "./parts"

export const title = "Open question answered"

// Figma 1228:51998: the AI home once there is data: three suggested questions picked from what changed this week, each with the number behind it.
const suggestions = [
  { title: "Why was my sleep short?", description: "7 h 40 m, 40 min under your usual" },
  { title: "How is my recovery?", description: "HRV (SDNN) 62 ms, last night" },
  { title: "What changed in my report?", description: "Vitamin D 18 to 31 ng/mL, your 12 Nov report" },
]

export default function OpenQuestionAnswered() {
  return (
    <AiScreen modeSwitch={false} end={<AiHistoryButton />} composer={false}>
      <div className="-mt-[15px] flex flex-col items-center">
        <div className="mt-[9px]">
          <AiOrb />
        </div>
        <h1 className="mt-[2px] text-[26px] leading-[34px] font-medium text-foreground">Ask about your body</h1>
        <p className="mt-[2px] text-sm leading-[18px] text-foreground/60">Picked from what changed this week</p>
        <ul className="mt-[22px] flex w-[346px] flex-col gap-1.5">
          {suggestions.map((s) => (
            <li key={s.title}>
              <AiPill title={s.title} description={s.description} />
            </li>
          ))}
        </ul>
        <div className="mt-[23px]">
          <AiHomeActions />
        </div>
      </div>
    </AiScreen>
  )
}
