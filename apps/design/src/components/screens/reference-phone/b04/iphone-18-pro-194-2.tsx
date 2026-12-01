import { CardHead, CardStack, GlowCard, PhonePage, SwitchRows } from "./parts"

export const title = "iPhone 18 Pro - 194"

// Figma 906:25118: What you share with Mum. Score and Sleep on, Blood results
// and Medicines off.
export default function IPhone18Pro194() {
  return (
    <PhonePage dock="twin-menu">
      <CardStack>
        <GlowCard className="h-[357px] justify-between px-[23px] py-[30px]">
          <CardHead title="What you share" description="With Mum." className="px-1" />
          <SwitchRows
            rows={[
              { label: "Score", on: true },
              { label: "Sleep", on: true },
              { label: "Blood results", on: false },
              { label: "Medicines", on: false },
            ]}
          />
        </GlowCard>
      </CardStack>
    </PhonePage>
  )
}
