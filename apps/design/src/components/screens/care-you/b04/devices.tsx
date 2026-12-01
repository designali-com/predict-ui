import { DevicesCard, YouPage } from "./parts"

export const title = "Devices"

// Figma 1282:66089: Devices: Apple Watch, Garmin Forerunner and the home scale with their last sync, and "Add a device".

export default function Devices() {
  return (
    <YouPage top={153}>
      <DevicesCard />
    </YouPage>
  )
}
