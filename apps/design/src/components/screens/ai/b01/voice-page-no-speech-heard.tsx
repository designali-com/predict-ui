"use client"

import * as React from "react"

import { Screen } from "../../screen"
import { AiOrb, VoiceScreenChrome, VoiceStatus } from "./parts"

export const title = "Voice page, no speech heard"

// Figma 1222:48684: the voice page when no words were heard. Try again with
// the microphone, or change the language.
export default function VoicePageNoSpeechHeard() {
  const [listening, setListening] = React.useState(false)
  return (
    <Screen>
      <VoiceScreenChrome state={listening ? "active" : "idle"} onMain={() => setListening((l) => !l)}>
        <AiOrb x={199} y={248} width={302} height={260} markWidth={42} flipped />
        <VoiceStatus label={listening ? "Listening" : "No speech heard"} top={392} />
        {listening ? null : (
          <>
            <p className="absolute top-[424px] left-1/2 w-[300px] -translate-x-1/2 text-center text-base leading-[22px] text-foreground/80">
              I did not hear any words. Try again, or check the language.
            </p>
            <button
              type="button"
              className="absolute top-[492px] left-[106px] flex h-12 w-[190px] items-center justify-center rounded-full border border-black/10 bg-background text-[15px] leading-5 text-foreground/80 outline-none transition-colors hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/15"
            >
              Language: English
            </button>
          </>
        )}
      </VoiceScreenChrome>
    </Screen>
  )
}
