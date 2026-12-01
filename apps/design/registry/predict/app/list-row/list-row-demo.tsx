"use client"

import { BloodTestIcon } from "@workspace/ui/predict/app/icons"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { SurfaceCard, SurfaceCardTitle } from "@workspace/ui/predict/app/surface-card"

export function ListRowDemo() {
  return (
    <SurfaceCard className="w-[370px] max-w-full gap-2 font-app">
      <SurfaceCardTitle className="px-2">Care team</SurfaceCardTitle>
      <ListGroup>
        <ListRow leading={<IconTile>M</IconTile>} title="Dr. Mehta" description="Your doctor" meta="Book" />
        <ListRow
          leading={<PersonAvatar name="Rohan Shah" src="/app/avatar-rohan.png" />}
          title="Rohan Shah"
          description="Health coach"
        />
        <ListRow
          leading={
            <IconTile>
              <BloodTestIcon />
            </IconTile>
          }
          title="Blood test"
          description={["Home visit", "Tue, 8:00 am"]}
          meta="2 coming up"
        />
      </ListGroup>
    </SurfaceCard>
  )
}
