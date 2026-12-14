"use client"

import * as React from "react"
import { QrCode, Smartphone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const DISMISS_STORAGE_KEY = "daily-ai-lab:qr-helper-dismissed"
const DISMISS_EVENT = "daily-ai-lab:qr-helper-change"

function subscribeDismissed(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange)
  window.addEventListener(DISMISS_EVENT, onStoreChange)
  return () => {
    window.removeEventListener("storage", onStoreChange)
    window.removeEventListener(DISMISS_EVENT, onStoreChange)
  }
}

function getDismissedSnapshot() {
  try {
    return window.localStorage.getItem(DISMISS_STORAGE_KEY) === "1"
  } catch {
    return false
  }
}

function getDismissedServerSnapshot() {
  return false
}

export function QrScanHelper() {
  const isPersistedDismissed = React.useSyncExternalStore(
    subscribeDismissed,
    getDismissedSnapshot,
    getDismissedServerSnapshot
  )
  const [sessionDismissed, setSessionDismissed] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  const dismissed = isPersistedDismissed || sessionDismissed

  function handleDismiss() {
    setSessionDismissed(true)
    try {
      window.localStorage.setItem(DISMISS_STORAGE_KEY, "1")
      window.dispatchEvent(new Event(DISMISS_EVENT))
    } catch {
      // Ignore storage write errors in restricted browsers
    }
  }

  if (dismissed) {
    return null
  }

  return (
    <>
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-cyan-500/25 bg-zinc-900/80 px-3 py-2 text-xs text-zinc-300 shadow-sm">
        <div className="flex min-w-0 items-center gap-2">
          <QrCode className="size-4 shrink-0 text-cyan-400" />
          <p className="leading-snug text-zinc-300">
            Watching on your phone? Screenshot the QR &amp; tap with Google Lens
            or iOS Live Text.{" "}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline cursor-pointer font-semibold text-emerald-300 underline decoration-emerald-500/50 underline-offset-2 hover:text-emerald-200"
            >
              How to scan
            </button>
          </p>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss scan helper"
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
        >
          <X className="size-3.5" />
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md border border-zinc-800 bg-zinc-950 p-5 text-zinc-100 ring-1 ring-zinc-800">
          <DialogHeader className="gap-1.5 pr-6 text-left">
            <div className="flex items-center gap-2 text-cyan-400">
              <Smartphone className="size-4" />
              <span className="text-xs font-semibold tracking-wide uppercase">
                Mobile Quick Tip
              </span>
            </div>
            <DialogTitle className="text-lg font-bold text-zinc-50">
              How to scan a QR code from a video
            </DialogTitle>
            <DialogDescription className="text-sm text-zinc-400">
              No second phone needed—open the link right from a screenshot.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-3 text-sm">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5">
              <h3 className="mb-1.5 font-semibold text-emerald-300">
                iPhone (iOS Live Text)
              </h3>
              <ol className="list-inside list-decimal space-y-1 text-zinc-300">
                <li>Take a screenshot of the video showing the QR code.</li>
                <li>
                  Open it in Photos, then tap and hold the QR code to open the
                  link.
                </li>
              </ol>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5">
              <h3 className="mb-1.5 font-semibold text-cyan-300">
                Android (Google Lens)
              </h3>
              <ol className="list-inside list-decimal space-y-1 text-zinc-300">
                <li>Take a screenshot of the video showing the QR code.</li>
                <li>
                  Open it in Google Photos (or tap Lens) and tap the detected
                  URL.
                </li>
              </ol>
            </div>
          </div>

          <Button
            type="button"
            onClick={() => setOpen(false)}
            className="min-h-11 w-full cursor-pointer bg-emerald-500 font-semibold text-zinc-950 hover:bg-emerald-400"
          >
            Got it
          </Button>
        </DialogContent>
      </Dialog>
    </>
  )
}
