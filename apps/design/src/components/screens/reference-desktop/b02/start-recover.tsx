"use client"

import { CenterLayout, DesktopField, DesktopPage, GoodToKnow, PrimaryAction } from "./parts"

export const title = "Start / Recover"

// Figma 903:10123: account recovery on desktop. Phone number and birth date fields, "Send code", and a note that results stay hidden until verified.
export default function StartRecover() {
  return (
    <DesktopPage>
      <CenterLayout
        top={352}
        title="Recover your account"
        lead="Confirm it is you."
        note={<GoodToKnow center>We never show your results until you are verified.</GoodToKnow>}
      >
        <DesktopField center label="Phone number" placeholder="+91 98765 43210" inputMode="tel" />
        <DesktopField center label="Birth date" placeholder="DD / MM / YYYY" inputMode="numeric" />
        <PrimaryAction>Send code</PrimaryAction>
      </CenterLayout>
    </DesktopPage>
  )
}
