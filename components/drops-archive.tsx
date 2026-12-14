"use client"

import * as React from "react"
import {
  Archive,
  Code2,
  ExternalLink,
  Search,
  Terminal,
  X,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { CopyPromptButton } from "@/components/copy-prompt-button"
import { cn } from "@/lib/utils"

interface DropsArchiveProps {
  drops: DailyDrop[]
}

export function DropsArchive({ drops }: DropsArchiveProps) {
  const [query, setQuery] = React.useState("")
  const [activeTool, setActiveTool] = React.useState<string>("All")
  const [selectedDrop, setSelectedDrop] = React.useState<DailyDrop | null>(null)

  const toolFilters = React.useMemo(() => {
    const tools = new Set<string>()
    for (const drop of drops) {
      for (const tool of drop.toolsUsed) {
        tools.add(tool)
      }
    }
    return ["All", ...Array.from(tools)]
  }, [drops])

  const filteredDrops = React.useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return drops.filter((drop) => {
      const matchesTool =
        activeTool === "All" || drop.toolsUsed.includes(activeTool)
      if (!matchesTool) return false

      if (!normalized) return true
      return (
        drop.title.toLowerCase().includes(normalized) ||
        drop.summary.toLowerCase().includes(normalized) ||
        drop.slug.toLowerCase().includes(normalized) ||
        `day #${drop.dayNumber}`.includes(normalized) ||
        `day ${drop.dayNumber}`.includes(normalized) ||
        drop.toolsUsed.some((t) => t.toLowerCase().includes(normalized))
      )
    })
  }, [drops, query, activeTool])

  return (
    <section aria-labelledby="archive-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Archive className="size-4 text-cyan-400" />
          <h2
            id="archive-heading"
            className="text-lg font-bold tracking-tight text-zinc-100"
          >
            Previous Drops Archive
          </h2>
        </div>
        <Badge
          variant="outline"
          className="border-zinc-800 bg-zinc-900 text-xs text-zinc-400"
        >
          {filteredDrops.length} {filteredDrops.length === 1 ? "app" : "apps"}
        </Badge>
      </div>

      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-400" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search drops, days, or tools..."
            aria-label="Search previous drops"
            className="h-11 rounded-xl border-zinc-800 bg-zinc-900/90 pr-10 pl-10 text-base text-zinc-100 placeholder:text-zinc-500 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {toolFilters.length > 1 && (
          <div
            role="group"
            aria-label="Filter drops by tool"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {toolFilters.map((tool) => {
              const isActive = activeTool === tool
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => setActiveTool(tool)}
                  aria-pressed={isActive}
                  className={cn(
                    "min-h-10 shrink-0 cursor-pointer rounded-full px-3.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/50"
                      : "bg-zinc-900 text-zinc-400 ring-1 ring-zinc-800 hover:bg-zinc-800 hover:text-zinc-200"
                  )}
                >
                  {tool}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {filteredDrops.length === 0 ? (
        <Card className="border border-zinc-800 bg-zinc-900/50 py-8 text-center ring-0">
          <CardContent className="flex flex-col items-center gap-3 px-4">
            <p className="text-base font-medium text-zinc-300">
              {drops.length === 0
                ? "More daily drops are on the way."
                : `No drops match "${query || activeTool}"`}
            </p>
            {(query || activeTool !== "All") && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setQuery("")
                  setActiveTool("All")
                }}
                className="min-h-10 border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
              >
                Reset filters
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredDrops.map((drop) => (
            <Card
              key={drop.slug}
              className="border border-zinc-800/90 bg-zinc-900/75 py-4 ring-0 transition-colors hover:border-zinc-700"
            >
              <CardHeader className="gap-1.5 px-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge className="h-6 bg-cyan-500/15 px-2.5 font-mono text-xs font-semibold text-cyan-300 ring-1 ring-cyan-500/30">
                    Day #{drop.dayNumber}
                  </Badge>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {drop.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-zinc-950/80 px-2 py-0.5 text-xs font-medium text-zinc-400 ring-1 ring-zinc-800"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <CardTitle className="pt-0.5 text-lg font-bold text-zinc-100">
                  {drop.title}
                </CardTitle>

                <CardDescription className="text-sm leading-relaxed text-zinc-300">
                  {drop.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-wrap gap-2 px-4 pt-1">
                <a
                  href={drop.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "default" }),
                    "min-h-10 flex-1 bg-zinc-100 font-semibold text-zinc-950 hover:bg-white"
                  )}
                >
                  <span>Live App</span>
                  <ExternalLink className="size-4" />
                </a>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedDrop(drop)}
                  className="min-h-10 flex-1 cursor-pointer border-zinc-700 bg-zinc-950/70 font-medium text-emerald-300 hover:border-emerald-500/50 hover:bg-zinc-800 hover:text-emerald-200"
                >
                  <Terminal className="size-4" />
                  <span>Copy Prompt</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog
        open={Boolean(selectedDrop)}
        onOpenChange={(open) => {
          if (!open) setSelectedDrop(null)
        }}
      >
        <DialogContent className="max-w-md border border-zinc-800 bg-zinc-950 p-5 text-zinc-100 ring-1 ring-zinc-800 sm:max-w-lg">
          {selectedDrop && (
            <>
              <DialogHeader className="gap-2 pr-6 text-left">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge className="h-6 bg-cyan-500/15 px-2.5 font-mono text-xs font-semibold text-cyan-300 ring-1 ring-cyan-500/30">
                    Day #{selectedDrop.dayNumber}
                  </Badge>
                  {selectedDrop.toolsUsed.map((tool) => (
                    <Badge
                      key={tool}
                      variant="outline"
                      className="h-6 border-zinc-800 bg-zinc-900 text-xs text-zinc-400"
                    >
                      {tool}
                    </Badge>
                  ))}
                </div>
                <DialogTitle className="text-xl font-bold text-zinc-50">
                  {selectedDrop.title}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-zinc-400">
                  {selectedDrop.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="max-h-64 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900/90 p-3.5">
                <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap text-zinc-200 sm:text-sm">
                  {selectedDrop.prompt}
                </pre>
              </div>

              <div className="flex flex-col gap-2.5">
                <CopyPromptButton
                  text={selectedDrop.prompt}
                  label="Copy Prompt"
                  className="bg-emerald-500 text-zinc-950 ring-0 hover:bg-emerald-400"
                />
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={selectedDrop.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "min-h-10 border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                    )}
                  >
                    <ExternalLink className="size-4" />
                    <span>Open Live</span>
                  </a>
                  <a
                    href={selectedDrop.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "min-h-10 border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                    )}
                  >
                    <Code2 className="size-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
