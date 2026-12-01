import { TopCard, TopCardText } from "../b02/parts"
import { TodayPage } from "./parts"

export const title = "Offline"

// Figma 1205:6606: Today with no connection: "You are offline" over the ring,
// showing what the phone saved at 7:10 am; the brief below as saved.

export default function Offline() {
  return (
    <TodayPage
      bodyTop={390}
      today="soft"
      chips={{ muscle: [230, 502], twin: [26, 562] }}
      briefTop={634}
      bottom="both"
    >
      <TopCard role="status">
        <h2 className="w-full text-lg leading-[1.25] font-medium">You are offline</h2>
        <TopCardText>Showing what this phone saved at 7:10 am. New logs are kept here and sent later.</TopCardText>
      </TopCard>
    </TodayPage>
  )
}
