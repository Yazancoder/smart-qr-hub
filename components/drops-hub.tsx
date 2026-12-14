"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { type DailyDrop } from "@/src/data/drops"
import { DropsArchive } from "@/components/drops-archive"
import { FeaturedDropCard } from "@/components/featured-drop-card"

interface DropsHubProps {
  drops: DailyDrop[]
}

export function DropsHub({ drops }: DropsHubProps) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const dayParam = searchParams.get("day")
  const parsedDay =
    dayParam !== null && dayParam.trim() !== "" ? Number(dayParam) : NaN

  const matchedDrop =
    Number.isInteger(parsedDay)
      ? drops.find((drop) => drop.dayNumber === parsedDay)
      : undefined

  const featuredDrop = matchedDrop ?? drops[0]
  const isCustomDay = Boolean(
    matchedDrop && drops[0] && matchedDrop.slug !== drops[0].slug
  )

  const archiveDrops = React.useMemo(
    () =>
      featuredDrop
        ? drops.filter((drop) => drop.slug !== featuredDrop.slug)
        : [],
    [drops, featuredDrop]
  )

  if (!featuredDrop) {
    return null
  }

  return (
    <>
      <FeaturedDropCard
        drop={featuredDrop}
        isCustomDay={isCustomDay}
        onResetToLatest={() => router.replace("/", { scroll: false })}
      />
      <DropsArchive drops={archiveDrops} />
    </>
  )
}
