"use client"

import { CalendarIcon, PhoneIcon } from "lucide-react"
import {
  AppPopover,
  AppPopoverContent,
  AppPopoverDescription,
  AppPopoverItem,
  AppPopoverTitle,
  AppPopoverTrigger,
} from "@workspace/ui/predict/app/app-glass"

export function AppGlassPopover() {
  return (
    <div
      data-slot="app-screen"
      className="relative flex h-[360px] w-[402px] max-w-full items-end justify-center overflow-hidden rounded-[35px] bg-[linear-gradient(160deg,var(--lavender),var(--background)_70%)] p-8 font-app text-foreground ring-1 ring-foreground/10"
    >
      <AppPopover>
        <AppPopoverTrigger size="lg" className="w-full">
          Contact Dr. Mehta
        </AppPopoverTrigger>
        <AppPopoverContent>
          <AppPopoverTitle>Dr. Mehta</AppPopoverTitle>
          <AppPopoverDescription>Usually replies within a day.</AppPopoverDescription>
          <AppPopoverItem>
            <CalendarIcon className="size-5" />
            Book a visit
          </AppPopoverItem>
          <AppPopoverItem>
            <PhoneIcon className="size-5" />
            Call the clinic
          </AppPopoverItem>
        </AppPopoverContent>
      </AppPopover>
    </div>
  )
}
