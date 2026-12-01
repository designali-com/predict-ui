import { CarePage, DeleteAccountForm } from "./parts"

export const title = "8 Delete account"

// Figma 1282:64012: "Delete your account?". What is erased after 30 days, the
// typed "delete my account" and password, then Delete account, Keep my
// account and Delete now instead.
export default function DeleteAccount() {
  return (
    <CarePage>
      <DeleteAccountForm />
    </CarePage>
  )
}
