import { CareCard, CareScene, ThreadComposer, ThreadHeader } from "./parts"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export const title = "Message a doctor"

// Figma 1281:61794: no connection in the thread: the question stays in the field, with Try again and Past chats.
export default function MessageADoctor() {
  return (
    <CareScene dock="ask" header={false}>
      <ThreadHeader title="Sleep last night" />
      <CareCard className="top-[198px] w-[345px] gap-3">
        <h2 className="w-full text-base leading-[21px] font-medium text-foreground">No connection</h2>
        <p className="w-full text-sm leading-[18px] text-foreground/70">
          Your question stays in the field. You can read past chats.
        </p>
        <div className="flex w-full gap-2.5">
          <PredictButton className="flex-1 bg-brand/80 text-[15px]">Try again</PredictButton>
          <PredictButton variant="soft" className="flex-1 text-[15px]">
            Past chats
          </PredictButton>
        </div>
      </CareCard>
      <ThreadComposer />
    </CareScene>
  )
}
