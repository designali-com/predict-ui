import { Droplet, Gauge, Heart, Plus, Shield } from "lucide-react"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { GroupLabel, MetricPage, PageCard, PageHeading } from "./parts"

export const title = "2 Add more"

// Figma 1278:53288: Add more: type a reading in by hand (blood pressure, glucose,
// weight), connect a device, or bring one in from a clinic.

type Entry = { icon: React.ReactNode; title: string; meta: string }

const BY_HAND: Entry[] = [
  { icon: <Heart strokeWidth={1.5} />, title: "Blood pressure", meta: "Type it in" },
  { icon: <Droplet strokeWidth={1.5} />, title: "Blood glucose", meta: "Type it in" },
  { icon: <Gauge strokeWidth={1.5} />, title: "Weight", meta: "Type it in" },
]

const FROM_DEVICE: Entry[] = [{ icon: <Plus strokeWidth={1.5} />, title: "Connect a device", meta: "Watch, cuff, scale" }]

const FROM_CLINIC: Entry[] = [
  { icon: <Shield strokeWidth={1.5} />, title: "Clinic analyser", meta: "After a clinic scan" },
  { icon: <Shield strokeWidth={1.5} />, title: "DXA scan", meta: "Upload a scan" },
]

function EntryGroup({ label, entries }: { label: string; entries: Entry[] }) {
  return (
    <PageCard className="gap-3">
      <GroupLabel>{label}</GroupLabel>
      <ListGroup divided className="w-full divide-black/15 dark:divide-white/15">
        {entries.map((entry) => (
          <ListRow
            key={entry.title}
            leading={<IconTile>{entry.icon}</IconTile>}
            title={entry.title}
            meta={entry.meta}
            dense
          />
        ))}
      </ListGroup>
    </PageCard>
  )
}

export default function AddMore() {
  return (
    <MetricPage tabs={false} top={143}>
      <PageCard className="gap-3">
        <PageHeading title="Add more" lead="Type it in, or let a device send it." />
      </PageCard>
      <EntryGroup label="By hand" entries={BY_HAND} />
      <EntryGroup label="From a device" entries={FROM_DEVICE} />
      <EntryGroup label="From a clinic" entries={FROM_CLINIC} />
    </MetricPage>
  )
}
