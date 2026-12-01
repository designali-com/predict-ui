import { MessageSquare, Shield } from "lucide-react"

import { ClinicianRow } from "@workspace/ui/predict/app/clinician"

import { DoctorPage, IconTileFor, MainAction, PageCard, PageHeading, RowList, SecondAction } from "./parts"

export const title = "Invite ready"

// Figma 1270:43544: the invite for Neha R.: WhatsApp sent, sharing waiting, the QR with its code, Done and Send again.
export default function InviteReady() {
  return (
    <DoctorPage>
      <PageCard className="items-center">
        <PageHeading title="Invite ready" lead="Neha R., 25 Nov" />
        <RowList>
          <ClinicianRow
            static
            leading={
              <IconTileFor>
                <MessageSquare aria-hidden="true" strokeWidth={1.75} />
              </IconTileFor>
            }
            title="WhatsApp"
            description="Sent, because they said yes"
            meta="Sent"
          />
          <ClinicianRow
            static
            leading={
              <IconTileFor>
                <Shield aria-hidden="true" strokeWidth={1.75} />
              </IconTileFor>
            }
            title="Sharing"
            description="Every switch starts off for them"
            meta="Waiting"
          />
        </RowList>
        <figure className="flex w-full flex-col items-center gap-2.5 rounded-[28px] border-[1.5px] border-lavender bg-white py-4">
          <img src="/app/doctor/b02/invite-qr.svg" alt="Invite QR code" width={147} height={147} className="size-[147px]" />
          <figcaption className="text-[15px] leading-[1.25] font-medium whitespace-nowrap text-black">
            Or type 000 000 in Predict
          </figcaption>
        </figure>
        <MainAction>Done</MainAction>
        <SecondAction>Send again</SecondAction>
      </PageCard>
    </DoctorPage>
  )
}
