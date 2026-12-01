import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { ReadsPage, RisingSheet, SheetNote } from "./parts"

export const title = "How this is used"

// Figma 1278:55280: the "How this is used" sheet over "What Predict reads":
// read only, never sold, how often, what is not kept, and how to switch it off.

export default function HowThisIsUsed() {
  return (
    <ReadsPage>
      <RisingSheet top={135} title="How this is used" description="What happens to the readings you allow.">
        <SheetNote title="Read only" className="py-3">
          Predict never writes to your phone&apos;s health store.
        </SheetNote>
        <SheetNote title="Never sold" className="py-3">
          Your readings are never sold and never used for advertising.
        </SheetNote>
        <SheetNote title="How often" className="py-3">
          It checks when your phone lets it, including when closed.
        </SheetNote>
        <SheetNote title="Not kept" className="py-3">
          Blood pressure estimated by a watch, body composition you typed in, and temperatures taken anywhere other
          than the mouth, armpit, ear or forehead.
        </SheetNote>
        <SheetNote title="Switch it off" className="py-3">
          Any time in the phone&apos;s settings. Readings already sent stay until you ask for them to be deleted.
        </SheetNote>
        <PredictButton block>Got it</PredictButton>
      </RisingSheet>
    </ReadsPage>
  )
}
