import { FactCard, GlassPanel, GoodToKnow, PanelScene } from "./parts"

export const title = "iPhone 18 Pro - 177"

// Figma 903:2877: Review your report on Twin: what was read from the upload
// (name and date, 24 markers, one to look at) before it is saved.
export default function IPhone18Pro177() {
  return (
    <PanelScene>
      <GlassPanel title="Review your report" description="Check before it is saved." top={151} height={520}>
        <div className="flex flex-col gap-[9px]">
          <FactCard title="Name and date">Match your booking.</FactCard>
          <FactCard title="24 markers read">All values recognised.</FactCard>
          <FactCard title="1 needs a look">Unit unclear on ferritin.</FactCard>
          <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
        </div>
      </GlassPanel>
    </PanelScene>
  )
}
