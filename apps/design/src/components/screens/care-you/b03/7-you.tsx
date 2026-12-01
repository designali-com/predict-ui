import {
  BellIcon,
  DownloadIcon,
  LockIcon,
  MessageSquareIcon,
  MicIcon,
  ShieldIcon,
  Trash2Icon,
  UserIcon,
  WatchIcon,
} from "lucide-react"

import { CardGroupLabel, CardHeading } from "@workspace/ui/predict/app/care"
import { DangerText } from "@workspace/ui/predict/app/confirmation"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { CarePage, GlassSheet, NotesCard } from "./parts"

export const title = "7 You"

// Figma 1282:63845: the You sheet risen over "Book a blood test". Who can see
// your record, your data (consent, download, delete account) and the app
// (devices, reminders, voice, help).
const row = "py-[5px]"

export default function You() {
  return (
    <CarePage>
      <NotesCard
        top={153}
        title="Book a blood test"
        description="Home collection, India only"
        notes={[
          { title: "Blood panel, 24 markers", text: "Rs 2,499. Home collection Rs 0." },
          { title: "Before the collection", text: "Fast from 10 pm the night before." },
          { title: "About this test", text: "Say why if you want to. Results go on your record." },
        ]}
        action="Choose an address"
      />

      <GlassSheet top={153} aria-label="You" className="gap-1.5">
        <CardHeading title="You" description="Rohan" className="h-11 ps-0" />

        <CardGroupLabel>Who can see your record</CardGroupLabel>
        <ListGroup className="w-full gap-1.5">
          <ListRow
            className={row}
            leading={<IconTile>M</IconTile>}
            title="Dr. Mehta, Mehta Health"
            description="Opened your 12 Nov report, 25 Nov"
          />
          <ListRow className={row} leading={<IconTile><LockIcon /></IconTile>} title="Last 7 days" meta="2 opened" />
          <ListRow className={row} leading={<IconTile><UserIcon /></IconTile>} title="Family sharing" />
        </ListGroup>

        <CardGroupLabel>Your data</CardGroupLabel>
        <ListGroup className="w-full gap-1.5">
          <ListRow className={row} leading={<IconTile><ShieldIcon /></IconTile>} title="Consent" />
          <ListRow className={row} leading={<IconTile><DownloadIcon /></IconTile>} title="Download your data" />
          <ListRow
            className={row}
            leading={<IconTile><Trash2Icon /></IconTile>}
            title={<DangerText>Delete account</DangerText>}
          />
        </ListGroup>

        <CardGroupLabel>The app</CardGroupLabel>
        <ListGroup className="w-full gap-1.5">
          <ListRow className={row} leading={<IconTile><WatchIcon /></IconTile>} title="Devices" meta="3 connected" />
          <ListRow className={row} leading={<IconTile><BellIcon /></IconTile>} title="Reminders and alerts" />
          <ListRow className={row} leading={<IconTile><MicIcon /></IconTile>} title="Voice" />
          <ListRow className={row} leading={<IconTile><MessageSquareIcon /></IconTile>} title="Help" />
        </ListGroup>
      </GlassSheet>
    </CarePage>
  )
}
