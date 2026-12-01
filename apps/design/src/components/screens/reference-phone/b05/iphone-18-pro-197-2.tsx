import { OpenPanel, PanelScene, ShareList } from "./parts"

export const title = "iPhone 18 Pro - 197"

// Figma 906:25423: Family, quiet hours for alerts about Mum: night and weekend
// alerts switched on, in a glass panel over Twin with the dock's menu open.
export default function IPhone18Pro1972() {
  return (
    <PanelScene dock="menu">
      <OpenPanel title="Quiet hours" description="Pause alerts about Mum." height={239}>
        <ShareList
          label="Quiet hours"
          rows={[
            { label: "Night alerts", on: true },
            { label: "Weekend alerts", on: true },
          ]}
        />
      </OpenPanel>
    </PanelScene>
  )
}
