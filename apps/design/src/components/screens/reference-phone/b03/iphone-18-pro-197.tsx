import { FactCard, GoodToKnow, OpenArrow, PanelHeading, TodayPanel, TodayScreen } from "./parts"

export const title = "iPhone 18 Pro - 197"

// Figma 903:2379: Today with the Daily brief open over the ring: three things
// worth knowing (sleep 40 min shorter, HRV steady, a light day) and Good to know.
export default function IPhone18Pro197() {
  return (
    <TodayScreen>
      <TodayPanel className="top-[289px] left-[11px] h-[486px] w-[381px] items-center gap-6 p-[30px]">
        <PanelHeading
          title="Daily brief"
          text="Three things worth knowing."
          action={<OpenArrow label="Open daily brief" />}
        />
        <div className="flex w-[341px] flex-col gap-1.5 [&>*]:rounded-[19px]">
          <FactCard title="Sleep was 40 min shorter">Compared with your 14-night average.</FactCard>
          <FactCard title="HRV is steady">Within your usual range.</FactCard>
          <FactCard title="Light day suggested">Keep effort easy today.</FactCard>
          <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
        </div>
      </TodayPanel>
    </TodayScreen>
  )
}
