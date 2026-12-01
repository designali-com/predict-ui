import { Activity, CalendarDays, Heart, Shield } from "lucide-react"

import { CardHead, CardStack, GlowCard, IconRows, PhonePage } from "./parts"

export const title = "iPhone 18 Pro - 193"

// Figma 903:4125: Modes, "Pick how Predict coaches you": Standard (On),
// Recovery, Travel and Training (Off), each opening its own page.
export default function IPhone18Pro193() {
  return (
    <PhonePage dock="twin-menu">
      <CardStack>
        <GlowCard className="h-[403px] justify-between px-[23px] py-[30px]">
          <CardHead title="Modes" description="Pick how Predict coaches you" className="px-1" />
          <IconRows
            rows={[
              { icon: <Shield />, title: "Standard", meta: "On" },
              { icon: <Heart />, title: "Recovery", meta: "Off" },
              { icon: <CalendarDays />, title: "Travel", meta: "Off" },
              { icon: <Activity />, title: "Training", meta: "Off" },
            ]}
          />
        </GlowCard>
      </CardStack>
    </PhonePage>
  )
}
