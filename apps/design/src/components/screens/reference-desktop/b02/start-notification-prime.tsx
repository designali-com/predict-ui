"use client"

import { BellIcon } from "lucide-react"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { ButtonStack } from "@workspace/ui/predict/app/predict-button"

import { DesktopPage, PrimaryAction, SecondaryAction } from "./parts"

export const title = "Start / Notification prime"

// Figma 903:10176: asking for notifications on desktop. A bell, "Know when it is ready", "Allow notifications" and "Not now".
export default function StartNotificationPrime() {
  return (
    <DesktopPage>
      <main className="absolute top-[360px] left-[660px] flex w-[600px] flex-col items-center gap-5 pb-6">
        <div className="flex w-full flex-col items-center gap-3.5 text-center">
          <IconTile className="size-[120px] rounded-[60px] [&_svg]:size-[52px]">
            <BellIcon strokeWidth={1.25} />
          </IconTile>
          <h1 className="text-[28px] leading-[34px] font-medium">Know when it is ready</h1>
          <p className="text-base leading-[22px] text-subtle">We will tell you the moment your report lands.</p>
        </div>
        <ButtonStack className="gap-4">
          <PrimaryAction block>Allow notifications</PrimaryAction>
          <SecondaryAction block>Not now</SecondaryAction>
        </ButtonStack>
      </main>
    </DesktopPage>
  )
}
