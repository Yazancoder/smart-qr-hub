"use client"

import * as React from "react"
import {
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  RotateCcw,
  Terminal,
  Zap,
} from "lucide-react"
import { type DailyDrop } from "@/src/data/drops"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CopyPromptButton } from "@/components/copy-prompt-button"
import { cn } from "@/lib/utils"

interface FeaturedDropCardProps {
  drop: DailyDrop
  isCustomDay?: boolean
  onResetToLatest?: () => void
}

export function FeaturedDropCard({
  drop,
  isCustomDay = false,
  onResetToLatest,
}: FeaturedDropCardProps) {
  const [isPromptExpanded, setIsPromptExpanded] = React.useState(true)

  return (
    <section aria-labelledby="featured-drop-heading">
      <Card className="relative overflow-hidden border border-emerald-500/30 bg-zinc-900/90 py-5 shadow-lg shadow-emerald-950/30 ring-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
        />

        <CardHeader className="gap-2.5 px-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge className="h-6 bg-emerald-500/15 px-2.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                <Zap className="size-3.5 text-emerald-400" />
                {isCustomDay ? `Linked • Day #${drop.dayNumber}` : "Featured Drop"}
              </Badge>
              {drop.toolsUsed.map((tool) => (
                <Badge
                  key={tool}
                  variant="outline"
                  className="h-6 border-zinc-700 bg-zinc-950/60 px-2 text-xs text-zinc-300"
                >
                  {tool}
                </Badge>
              ))}
            </div>

            {isCustomDay && onResetToLatest && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onResetToLatest}
                className="h-8 cursor-pointer px-2.5 text-xs text-cyan-300 hover:bg-zinc-800 hover:text-cyan-200"
              >
                <RotateCcw className="size-3.5" />
                <span>Latest</span>
              </Button>
            )}
          </div>

          <CardTitle
            id="featured-drop-heading"
            className="text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl"
          >
            Day #{drop.dayNumber} — {drop.title}
          </CardTitle>

          <CardDescription className="text-base leading-relaxed text-zinc-300">
            {drop.summary}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 px-5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={drop.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "min-h-11 w-full bg-emerald-500 text-base font-semibold text-zinc-950 shadow-sm shadow-emerald-500/20 hover:bg-emerald-400"
              )}
            >
              <span>Open Live App</span>
              <ExternalLink className="size-4" />
            </a>

            <a
              href={drop.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "min-h-11 w-full border-zinc-700 bg-zinc-950/70 text-base font-medium text-zinc-100 hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
              )}
            >
              <Code2 className="size-4 text-cyan-400" />
              <span>View GitHub Code</span>
            </a>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/90 p-3.5">
            <button
              type="button"
              onClick={() => setIsPromptExpanded((prev) => !prev)}
              aria-expanded={isPromptExpanded}
              className="flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 text-left text-sm font-semibold text-zinc-200 transition-colors hover:text-emerald-300"
            >
              <span className="flex items-center gap-2">
                <Terminal className="size-4 text-emerald-400" />
                <span>Exact AI Prompt Used</span>
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                {isPromptExpanded ? "Hide" : "Show"}
                {isPromptExpanded ? (
                  <ChevronUp className="size-4" />
                ) : (
                  <ChevronDown className="size-4" />
                )}
              </span>
            </button>

            {isPromptExpanded && (
              <div className="mt-2.5 flex flex-col gap-3">
                <div className="max-h-52 overflow-y-auto rounded-lg border border-zinc-800/90 bg-zinc-900/70 p-3">
                  <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap text-zinc-200 sm:text-sm">
                    {drop.prompt}
                  </pre>
                </div>
                <CopyPromptButton
                  text={drop.prompt}
                  label="Copy Prompt"
                  className="bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-500/40 hover:bg-cyan-500/25 hover:text-cyan-100"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
