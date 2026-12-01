import { PlusIcon } from "lucide-react"

import { AppSearchInput, PredictButton } from "@workspace/ui/predict/app"

import { AiPill, AiScreen } from "./parts"

export const title = "Past chats"

// Figma 1228:51853: the list of past chats with a search field and a new-chat button, newest first.
const chats = [
  { title: "Vitamin D follow-up", date: "25 Nov" },
  { title: "Sleep and HRV", date: "24 Nov" },
  { title: "Cholesterol panel review", date: "18 Nov" },
]

export default function PastChats() {
  return (
    <AiScreen composer={false}>
      <div className="flex items-center gap-2 ps-[3px]">
        <AppSearchInput
          aria-label="Search chats"
          placeholder="Search chats"
          className="w-[289px] [&_input]:bg-background [&_input]:shadow-none [&_input]:border [&_input]:border-black/10 dark:[&_input]:border-white/15"
        />
        <PredictButton variant="soft" size="icon-lg" aria-label="New chat">
          <PlusIcon size={24} strokeWidth={1} absoluteStrokeWidth />
        </PredictButton>
      </div>
      <ul className="mt-4 flex flex-col gap-4">
        {chats.map((chat) => (
          <li key={chat.title}>
            <AiPill title={chat.title} date={chat.date} />
          </li>
        ))}
      </ul>
    </AiScreen>
  )
}
