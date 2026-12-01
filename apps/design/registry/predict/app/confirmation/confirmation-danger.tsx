"use client"

import { TrashIcon } from "lucide-react"
import {
  ConfirmationHero,
  ConfirmationText,
  DangerButton,
  DangerLink,
  DangerText,
} from "@workspace/ui/predict/app/confirmation"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"

export function ConfirmationDanger() {
  return (
    <div className="flex w-[402px] max-w-full flex-col items-center gap-6 py-6 font-app">
      <ConfirmationHero icon={<TrashIcon />} title="Delete your account?">
        <ConfirmationText>We keep it for 30 days. Sign in again to keep it.</ConfirmationText>
      </ConfirmationHero>
      <div className="flex flex-col items-center gap-1">
        <DangerButton>Delete account</DangerButton>
        <DangerLink weight="medium">Delete now instead</DangerLink>
      </div>
      <ListGroup className="w-[340px] max-w-full">
        <ListRow title={<DangerText>Cancel visit</DangerText>} description="Thu, 3 Dec · 10:30" />
      </ListGroup>
    </div>
  )
}
