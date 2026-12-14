import { Suspense } from "react"
import { CompactHeader } from "@/components/compact-header"
import { DropsArchive } from "@/components/drops-archive"
import { DropsHub } from "@/components/drops-hub"
import { FeaturedDropCard } from "@/components/featured-drop-card"
import { QrScanHelper } from "@/components/qr-scan-helper"
import { DAILY_DROPS } from "@/src/data/drops"

function DefaultDropsFallback() {
  const [featured, ...rest] = DAILY_DROPS
  if (!featured) return null

  return (
    <>
      <FeaturedDropCard drop={featured} />
      <DropsArchive drops={rest} />
    </>
  )
}

export default function Page() {
  return (
    <div className="relative min-h-svh overflow-x-hidden bg-zinc-950 text-zinc-50">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14),_transparent_70%)]"
      />

      <main className="relative mx-auto flex w-full max-w-lg flex-col gap-5 px-4 pt-4 pb-12">
        <QrScanHelper />
        <CompactHeader />
        <Suspense fallback={<DefaultDropsFallback />}>
          <DropsHub drops={DAILY_DROPS} />
        </Suspense>
      </main>
    </div>
  )
}
