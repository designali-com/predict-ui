import { PlusIcon } from "lucide-react"

import { AppSearchInput, PredictButton } from "@workspace/ui/predict/app"

import { AiScreen, PastChatRow } from "./parts"

export const title = "iPhone 18 Pro - 175"

// Figma 932:2523: past chats: "Search chats" and a new-chat button, then the
// Vitamin D, Sleep & HRV and cholesterol chats, each with its time.
const CHATS = [
  { title: "Vitamin D follow-up", time: "7:30 pm" },
  { title: "Sleep & HRV check-in", time: "7:30 pm" },
  { title: "Cholesterol panel review", time: "7:30 pm" },
]

export default function IPhone18Pro1753() {
  return (
    <AiScreen composer={false}>
      <div className="flex items-center gap-2 ps-[3px]">
        <AppSearchInput
          aria-label="Search chats"
          placeholder="Search chats"
          className="w-[289px] [&_input]:border [&_input]:border-black/10 [&_input]:bg-background [&_input]:shadow-none dark:[&_input]:border-white/15"
        />
        <PredictButton variant="soft" size="icon-lg" aria-label="New chat">
          <PlusIcon size={24} strokeWidth={1} absoluteStrokeWidth />
        </PredictButton>
      </div>
      <ul className="mt-[11px] flex flex-col gap-[11px] ps-[3px]">
        {CHATS.map((chat) => (
          <li key={chat.title}>
            <PastChatRow title={chat.title} time={chat.time} />
          </li>
        ))}
      </ul>
    </AiScreen>
  )
}
