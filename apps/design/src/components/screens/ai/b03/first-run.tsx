import { AiGlassCard, AiHistoryButton, AiHomeActions, AiOrb, AiScreen } from "./parts"

export const title = "First run"

// Figma 1228:51021: Ask PREDICT the first time: the orb, "Ask about your body", what the AI does and does not do, then Chat, Voice and Log your food.
export default function FirstRun() {
  return (
    <AiScreen modeSwitch={false} end={<AiHistoryButton />} composer={false}>
      <div className="-mt-[15px] flex flex-col items-center">
        <div className="mt-[9px]">
          <AiOrb />
        </div>
        <h1 className="mt-[2px] text-[26px] leading-[34px] font-medium text-foreground">Ask about your body</h1>
        <AiGlassCard className="mt-[23px] text-base leading-[21px] text-foreground">
          <p>I explain your numbers and say where each one came from.</p>
          <p>I do not diagnose, and I do not change a medicine.</p>
          <p>I read and send nothing until you say yes. I ask with your first question.</p>
        </AiGlassCard>
        <div className="mt-[53px]">
          <AiHomeActions />
        </div>
      </div>
    </AiScreen>
  )
}
