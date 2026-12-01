"use client"

import { TabsContent } from "@workspace/ui/components/tabs"
import { AppTabs, AppTabsList, AppTabsTrigger } from "@workspace/ui/predict/app/app-glass"

export function AppGlassTabs() {
  return (
    <div className="flex flex-col items-center gap-6 font-app">
      <AppTabs defaultValue="week">
        <AppTabsList>
          <AppTabsTrigger value="day">Day</AppTabsTrigger>
          <AppTabsTrigger value="week">Week</AppTabsTrigger>
          <AppTabsTrigger value="month">Month</AppTabsTrigger>
        </AppTabsList>
        <TabsContent value="day" className="text-center text-sm">Today so far.</TabsContent>
        <TabsContent value="week" className="text-center text-sm">The last 7 days.</TabsContent>
        <TabsContent value="month" className="text-center text-sm">The last 30 days.</TabsContent>
      </AppTabs>
      <AppTabs defaultValue="notes">
        <AppTabsList>
          <AppTabsTrigger value="notes" tone="secondary">Notes</AppTabsTrigger>
          <AppTabsTrigger value="labs" tone="secondary">Labs</AppTabsTrigger>
        </AppTabsList>
      </AppTabs>
    </div>
  )
}
