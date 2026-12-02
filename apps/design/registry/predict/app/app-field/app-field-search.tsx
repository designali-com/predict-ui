"use client"

import { AppSearchInput } from "@workspace/ui/predict/app/app-field"

export function AppFieldSearch() {
  return (
    <div className="w-[370px] max-w-full">
      <AppSearchInput placeholder="Search by name" aria-label="Search by name" />
    </div>
  )
}
