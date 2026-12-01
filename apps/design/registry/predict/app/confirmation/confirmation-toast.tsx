"use client"

import { AppToast } from "@workspace/ui/predict/app/confirmation"

export function ConfirmationToast() {
  return (
    <div className="flex w-[402px] max-w-full flex-col gap-3 rounded-[35px] bg-[linear-gradient(160deg,var(--lavender),var(--background)_70%)] p-4 font-app">
      <AppToast>Account kept. Sharing and sync are back.</AppToast>
      <AppToast>
        <span>Visit cancelled.</span>
        <button type="button" className="text-[15px] font-medium text-brand dark:text-primary">
          Undo
        </button>
      </AppToast>
    </div>
  )
}
