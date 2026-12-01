import { CarePage, DeleteAccountForm } from "./parts"

export const title = "Delete: not confirmed"

// Figma 1282:64353: the delete form before it is confirmed, the same page as
// 8 Delete account: the typed phrase and password, Delete account, Keep my
// account and Delete now instead.
export default function DeleteNotConfirmed() {
  return (
    <CarePage>
      <DeleteAccountForm />
    </CarePage>
  )
}
