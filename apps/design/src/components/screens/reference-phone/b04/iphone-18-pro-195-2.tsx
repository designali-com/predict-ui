import { Gauge, Heart, Moon } from "lucide-react"

import { CardHead, CardStack, GlowCard, IconRows, PhonePage } from "./parts"

export const title = "iPhone 18 Pro - 195"

// Figma 906:25228: what Mum shares with you. Score 74, Sleep 6.8 h and Heart
// rate 66 bpm, each opening the reading.
export default function IPhone18Pro195() {
  return (
    <PhonePage dock="twin-menu">
      <CardStack>
        <GlowCard className="h-[357px] justify-between px-[23px] py-[30px]">
          <CardHead title="Mum" description="Shared with you" className="px-1" />
          <IconRows
            rows={[
              { icon: <Gauge />, title: "Score", meta: "74" },
              { icon: <Moon />, title: "Sleep", meta: "6.8 h" },
              { icon: <Heart />, title: "Heart rate", meta: "66 bpm" },
            ]}
          />
        </GlowCard>
      </CardStack>
    </PhonePage>
  )
}
