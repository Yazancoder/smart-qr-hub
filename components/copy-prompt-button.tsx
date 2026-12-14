"use client"

import * as React from "react"
import { Check, Copy, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CopyPromptButtonProps {
  text: string
  className?: string
  label?: string
  size?: "default" | "lg"
}

export function CopyPromptButton({
  text,
  className,
  label = "Copy Prompt",
  size = "lg",
}: CopyPromptButtonProps) {
  const [status, setStatus] = React.useState<"idle" | "copied" | "error">("idle")
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  async function handleCopy() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        throw new Error("Clipboard API unavailable")
      }
      setStatus("copied")
    } catch {
      try {
        const textarea = document.createElement("textarea")
        textarea.value = text
        textarea.setAttribute("readonly", "")
        textarea.style.position = "fixed"
        textarea.style.opacity = "0"
        document.body.appendChild(textarea)
        textarea.select()
        const ok = document.execCommand("copy")
        document.body.removeChild(textarea)
        setStatus(ok ? "copied" : "error")
      } catch {
        setStatus("error")
      }
    }

    timeoutRef.current = setTimeout(() => {
      setStatus("idle")
    }, 2200)
  }

  return (
    <Button
      type="button"
      onClick={handleCopy}
      size={size}
      className={cn(
        "min-h-11 w-full cursor-pointer font-semibold transition-all duration-150",
        status === "copied"
          ? "bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
          : status === "error"
            ? "bg-rose-500/20 text-rose-200 ring-1 ring-rose-500/50 hover:bg-rose-500/30"
            : "bg-zinc-800 text-zinc-100 ring-1 ring-zinc-700 hover:bg-zinc-700 hover:text-white",
        className
      )}
    >
      {status === "copied" ? (
        <>
          <Check className="size-4 shrink-0" />
          <span>Copied!</span>
        </>
      ) : status === "error" ? (
        <>
          <AlertCircle className="size-4 shrink-0" />
          <span>Copy failed — select text manually</span>
        </>
      ) : (
        <>
          <Copy className="size-4 shrink-0" />
          <span>{label}</span>
        </>
      )}
    </Button>
  )
}
