"use client"

import * as React from "react"
import { Upload } from "lucide-react"

import {
  BackButton,
  GlassSurfaceCard,
  PersonAvatar,
  PredictButton,
  StatusBar,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { ScanHero } from "./parts"

export const title = "Proposed Twin / 2 Scan or pick a file"

// Figma 1209:9665: "Pick a file" open as a glass sheet over Scan your report:
// a dashed drop zone for the PDF report and Continue.
export default function ProposedScanOrPickAFile() {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = React.useState<string | null>(null)

  return (
    <Screen>
      <StatusBar />
      <header className="relative z-20 flex items-start justify-between pt-[51px] pr-[47px] pl-[39px]">
        <BackButton className="mt-2.5" />
        <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring />
      </header>
      <div className="mt-[108px]">
        <ScanHero />
      </div>
      <VioletBackdrop variant="fade" fadeHeight={114} />

      <section role="dialog" aria-label="Pick a file" className="absolute top-[372px] left-0 z-40 h-[616px] w-[402px]">
        <GlassSurfaceCard className="size-full items-center gap-6 rounded-[40px] bg-lavender/20 px-[30px] py-5 shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]">
          <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50" />
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-[21px] leading-6 text-foreground">Pick a file</h2>
            <p className="w-[243px] text-[10px] leading-[14px] text-foreground">
              Get a clearer picture of your health with accurate blood testing and regular health monitoring.
            </p>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-[242px] w-full shrink-0 flex-col items-center justify-center gap-[17px] rounded-[30px] border border-dashed border-brand bg-white/50 text-foreground outline-none hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-primary dark:bg-white/5"
          >
            <Upload className="size-[49px]" strokeWidth={1} />
            <span className="w-[243px] text-[10px] leading-[14px]">
              {fileName ?? "upload or drop here your pdf report"}
            </span>
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,image/*"
            className="sr-only"
            tabIndex={-1}
            onChange={(event) => setFileName(event.target.files?.[0]?.name ?? null)}
          />
          <PredictButton className="w-[321px]">Continue</PredictButton>
        </GlassSurfaceCard>
      </section>
    </Screen>
  )
}
