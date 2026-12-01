import { PredictButton, SurfaceCard } from "@workspace/ui/predict/app"

import { CardHead, TwinCard, TwinPage } from "../b01/parts"
import { TipCard } from "./parts"

export const title = "GLP-1 this week"

// Figma 915:12610: the GLP-1 card on Twin: "This week, week 2 of treatment",
// three tips (protein, hydration, strength), a Good to know note and Log a meal.

const TIPS = [
  { title: "Protein goal", text: "Aim for 1.2 g per kg." },
  { title: "Hydration", text: "Drink steadily through the day." },
  { title: "Strength", text: "Two short sessions." },
]

export default function Glp1ThisWeek() {
  return (
    <TwinPage header="back" contentClassName="pt-10">
      <TwinCard className="gap-5 px-[23px]">
        <CardHead title="This week" detail="Week 2 of treatment." open="Open GLP-1 plan" />
        <div className="flex flex-col gap-3.5">
          {TIPS.map((tip) => (
            <TipCard key={tip.title} title={tip.title} text={tip.text} />
          ))}
          <SurfaceCard tone="lavender" radius="md" padding="md" className="w-full gap-1.5 shadow-none">
            <h3 className="text-[15px] leading-[1.25] font-medium text-brand dark:text-primary">Good to know</h3>
            <p className="text-sm leading-5 text-foreground">
              Placeholder content for design review. Values are examples.
            </p>
          </SurfaceCard>
        </div>
        <PredictButton block>Log a meal</PredictButton>
      </TwinCard>
    </TwinPage>
  )
}
