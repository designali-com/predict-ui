import { Trash2Icon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, SoftAction, WhitePage } from "./parts"

export const title = "Delete account confirm"

// Figma 915:6361: You, confirming account deletion. A bin in a lavender disc,
// "This removes your data. It cannot be undone.", Delete account and Keep it.

export default function DeleteAccountConfirm() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<Trash2Icon strokeWidth={1.5} />}
        title="Delete your account?"
        text="This removes your data. It cannot be undone."
      />
      <PredictButton block>Delete account</PredictButton>
      <SoftAction>Keep it</SoftAction>
    </WhitePage>
  )
}
