"use client"

import { AppSearchInput } from "@workspace/ui/predict/app/app-field"

export function AppFieldSearch() {
  return (
    <div className="w-[370px] max-w-full font-app">
      <AppSearchInput placeholder="Search by name" aria-label="Search by name" />
    </div>
  )
}
