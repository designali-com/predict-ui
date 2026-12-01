import { CareScene, CareTeamCard } from "./parts"

export const title = "1 Care team"

// Figma 1281:60830: Care team, Dr. Mehta and Dr. Rao, Blood test, My bookings and Book a visit.
export default function CareTeam() {
  return (
    <CareScene>
      <CareTeamCard />
    </CareScene>
  )
}
