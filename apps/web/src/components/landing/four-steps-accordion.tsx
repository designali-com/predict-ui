"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"

// Only the "Blood Collection" body is in the Figma design; the other four are placeholder copy
// (TODO: replace with approved copy).
const steps = [
  {
    value: "blood-collection",
    title: "Blood Collection",
    body: "Upload an existing blood report or complete a blood test through one of our partner laboratories.",
  },
  {
    value: "biomarker-analysis",
    title: "AI Biomarker Analysis",
    body: "Our AI reads every biomarker in your report and maps it against optimal ranges, not just normal ones.",
  },
  {
    value: "biological-age",
    title: "Biological Age Assessment",
    body: "See how old your body is behaving compared with your calendar age, and which systems are driving the gap.",
  },
  {
    value: "health-protocol",
    title: "Personalized Health Protocol",
    body: "Get a clear plan for nutrition, training, sleep and supplementation built around your own results.",
  },
  {
    value: "progress-tracking",
    title: "Continuous Progress Tracking",
    body: "Retest over time and watch your biomarkers and biological age respond to the changes you make.",
  },
] as const

/** The "Four Steps" accordion: one step open at a time, the first open by default. */
export function FourStepsAccordion() {
  return (
    <Accordion
      defaultValue={[steps[0].value]}
      className="overflow-visible rounded-none border-0 shadow-none! [&_[data-slot=accordion-content]]:px-0"
    >
      {steps.map((step) => (
        <AccordionItem
          key={step.value}
          value={step.value}
          className="border-dashed border-foreground/25 data-open:bg-transparent"
        >
          <AccordionTrigger className="items-center gap-6 px-0 py-[22px] text-xl leading-[1.1] font-medium text-foreground hover:no-underline focus-visible:border-transparent focus-visible:ring-offset-2 **:data-[slot=accordion-trigger-icon]:size-6 **:data-[slot=accordion-trigger-icon]:stroke-[1.5] **:data-[slot=accordion-trigger-icon]:text-foreground">
            {step.title}
          </AccordionTrigger>
          <AccordionContent className="-mt-1 pb-6">
            <p className="max-w-[368px] text-xs leading-5 text-foreground/60">{step.body}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
