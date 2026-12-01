import { HeartSystemCard, SystemTabs, TwinPage } from "./parts"

export const title = "iPhone 18 Pro - 171"

// Figma 903:2584: Twin scrolled to the body systems. "Good Morning, Rohan", the
// system tabs with Heart selected, then the heart card: 2 results above range,
// the heart render, Blood sugar (18 ng/mL) and Vitamins and minerals (3.4 mg/L).
export default function IPhone18Pro171() {
  return (
    <TwinPage contentClassName="gap-[13px] pt-[34px]">
      <SystemTabs systems={["Immune", "Heart", "Bones", "Brain"]} />
      <HeartSystemCard />
    </TwinPage>
  )
}
