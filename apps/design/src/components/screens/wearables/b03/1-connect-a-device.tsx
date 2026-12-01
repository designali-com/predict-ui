import { PageTitle, TextLink } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DeviceList, DevicePage } from "./parts"

export const title = "1 Connect a device"

// Figma 957:1306: step 1 of connecting a wearable: pick a watch from the list
// (Apple, Samsung, Fitbit, Garmin), Not now, or "My device is not listed".

export default function ConnectADevice() {
  return (
    <DevicePage>
      <PageTitle className="absolute top-[112px] left-1/2 w-[248px] -translate-x-1/2 text-center">Connect a device</PageTitle>
      <p className="absolute top-[215px] left-1/2 w-[313px] -translate-x-1/2 text-center text-base leading-[1.25] text-foreground">
        Pick what you already wear.
      </p>
      <DeviceList
        className="top-[302px]"
        devices={["Apple Watch", "Samsung Galaxy Watch", "Fitbit Versa", "Garmin Forerunner"]}
      />
      <PredictButton variant="accent" className="absolute top-[579px] left-1/2 z-10 w-[290px] -translate-x-1/2">
        Not now
      </PredictButton>
      <TextLink className="absolute top-[645px] left-1/2 z-10 -translate-x-1/2 no-underline">My device is not listed</TextLink>
    </DevicePage>
  )
}
