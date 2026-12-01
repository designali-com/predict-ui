import { MessageSquareIcon, MicIcon, SparkleIcon } from "lucide-react"

import { ChatIconButton } from "@workspace/ui/predict/app"
import { ShareSwitch } from "@workspace/ui/predict/app/family"
import { ChevronLeftIcon } from "@workspace/ui/predict/app/icons"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { Screen } from "../../screen"
import { AiBackdrop, AiDock } from "../b01/parts"
import { FloatingCard } from "./parts"

export const title = "Voice in You, destination"

// Figma 1222:49227: the Voice settings page in You: voice, speed and language, then the hands-free switches (both off).
const rows = [
  { Icon: MicIcon, title: "Voice", meta: "Calm" },
  { Icon: SparkleIcon, title: "Speed", meta: "Normal" },
  { Icon: MessageSquareIcon, title: "Language", meta: "English" },
]

export default function VoiceInYouDestination() {
  return (
    <Screen>
      <AiBackdrop />
      <ChatIconButton aria-label="Back" className="absolute top-[55px] left-[27px] z-20">
        <ChevronLeftIcon />
      </ChatIconButton>

      <FloatingCard top={151} className="z-10 w-[346px]">
        <h1 className="relative text-[30px] leading-9 font-medium text-foreground">Voice</h1>
        <p className="relative text-[15px] leading-[21px] text-subtle">How Predict speaks.</p>
        <ListGroup className="relative w-full gap-0">
          {rows.map(({ Icon, title, meta }) => (
            <ListRow
              key={title}
              leading={
                <IconTile>
                  <Icon strokeWidth={1.5} />
                </IconTile>
              }
              title={title}
              meta={meta}
            />
          ))}
        </ListGroup>
      </FloatingCard>

      <FloatingCard top={515} className="z-10 w-[346px] gap-0">
        <div className="relative flex w-full flex-col px-3">
          <ShareSwitch label={'Say "Hi Predict"'} className="h-[60px]" />
          <ShareSwitch label="Only on charger" className="h-[60px]" />
        </div>
        <p className="relative w-full pt-4 text-center text-sm leading-5 text-foreground/70">
          Hands-free is off until you turn it on.
        </p>
      </FloatingCard>

      <AiDock />
    </Screen>
  )
}
