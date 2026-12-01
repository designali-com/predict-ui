"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

export function CardGlass() {
  return (
    <div className="flex w-full max-w-md items-center justify-center rounded-[32px] bg-linear-to-br from-violet-400 via-fuchsia-300 to-sky-300 p-8">
      <Card variant="glass" className="w-full max-w-xs">
        <CardHeader>
          <CardTitle>Biological age</CardTitle>
          <CardDescription>Updated after your last panel.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-medium tabular-nums">
            34 <span className="text-sm text-muted-foreground">years</span>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
