import { Shield } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard, SurfaceCardTitle } from "@workspace/ui/predict/app/surface-card"

import { CenterNotice, PhonePage, WeekDial } from "./parts"

export const title = "iPhone 18 Pro - 199"

// Figma 903:1168: the Recovery mode sheet over Today. "Try Recovery mode? Your
// HRV dipped two nights in a row." What changes, How long, then Turn on and
// Not now.
export default function IPhone18Pro199() {
  return (
    <PhonePage dock="today" backdrop="glow">
      <WeekDial />
      <CenterNotice
        icon={<Shield className="size-[52px] fill-current" strokeWidth={1.5} />}
        title="Recovery mode is on"
        description="We have lightened today's targets."
        primary="Back to Today"
      />
      <GlassSurfaceCard
        role="dialog"
        aria-label="Try Recovery mode?"
        className="absolute top-[372px] left-1/2 z-50 h-[616px] w-[401px] -translate-x-1/2 items-center gap-[15px] px-[30px] py-5 shadow-surface"
      >
        <span aria-hidden="true" className="h-[7px] w-[149px] rounded-full bg-brand/50" />
        <div className="flex w-full flex-col items-center gap-3 text-center">
          <SurfaceCardTitle>Try Recovery mode?</SurfaceCardTitle>
          <p className="text-xs leading-[14px] text-foreground">Your HRV dipped two nights in a row.</p>
        </div>
        <div className="flex w-full flex-col gap-3 pt-3">
          <SheetFact title="What changes" text="Lighter targets and calmer reminders." />
          <SheetFact title="How long" text="Until your next steady night." />
        </div>
        <div className="flex w-[321px] flex-col gap-3">
          <PredictButton block>Turn on</PredictButton>
          <PredictButton block variant="accent" className="text-sm leading-5">
            Not now
          </PredictButton>
        </div>
      </GlassSurfaceCard>
    </PhonePage>
  )
}

function SheetFact({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex w-full flex-col gap-1 rounded-[32px] border border-lavender bg-lavender p-7">
      <p className="text-[17px] leading-none font-medium text-foreground">{title}</p>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </div>
  )
}
