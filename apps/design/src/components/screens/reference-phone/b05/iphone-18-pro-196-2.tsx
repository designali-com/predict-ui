import { FactCard, OpenPanel, PanelScene } from "./parts"

export const title = "iPhone 18 Pro - 196"

// Figma 906:25327: Family, Mum's recent changes in the last 7 days (sleep
// dropped, steps up) in a glass panel over Twin, with the dock's menu open.
export default function IPhone18Pro1962() {
  return (
    <PanelScene dock="menu">
      <OpenPanel title="Recent changes" description="For Mum, last 7 days." height={303}>
        <div className="flex flex-col gap-3.5">
          <FactCard title="Sleep dropped">Three short nights.</FactCard>
          <FactCard title="Steps up">Walks resumed.</FactCard>
        </div>
      </OpenPanel>
    </PanelScene>
  )
}
