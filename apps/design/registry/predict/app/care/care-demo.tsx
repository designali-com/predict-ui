"use client"

import { CardGroupLabel, CardHeading } from "@workspace/ui/predict/app/care"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

export function CareDemo() {
  return (
    <SurfaceCard className="w-[380px] max-w-full gap-2 font-app">
      <CardHeading title="Care team" description="Your doctors and who can see your record." />
      <CardGroupLabel>Your doctors</CardGroupLabel>
      <ListGroup>
        <ListRow leading={<PersonAvatar name="Dr. Mehta" />} title="Dr. Mehta" description="Family doctor" />
        <ListRow leading={<PersonAvatar name="Dr. Rao" />} title="Dr. Rao" description="Cardiologist" />
      </ListGroup>
      <CardGroupLabel>Who can see your record</CardGroupLabel>
      <ListGroup>
        <ListRow leading={<PersonAvatar name="Asha" />} title="Asha" meta="Full record" />
      </ListGroup>
    </SurfaceCard>
  )
}
