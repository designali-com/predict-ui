import { CardHead, CardStack, GlowCard, PhonePage, TrendRow } from "./parts"

export const title = "iPhone 18 Pro - 192"

// Figma 903:4057: the trial result, before and after. Vitamin D 31 to 38 (Up),
// Sleep 6.9 to 7.2 h (Up), HRV 52 to 52 (Same).
export default function IPhone18Pro192() {
  return (
    <PhonePage dock="twin-menu">
      <CardStack>
        <GlowCard className="h-[326px] justify-between px-[23px] py-[30px]">
          <CardHead title="Trial result" description="Before and after." className="px-1" />
          <div role="list" className="flex flex-col">
            <TrendRow title="Vitamin D" value="31 to 38" trend="Up" />
            <TrendRow title="Sleep" value="6.9 to 7.2 h" trend="Up" />
            <TrendRow title="HRV" value="52 to 52" trend="Same" />
          </div>
        </GlowCard>
      </CardStack>
    </PhonePage>
  )
}
