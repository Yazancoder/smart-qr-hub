export interface DailyDrop {
  dayNumber: number
  title: string
  slug: string
  summary: string
  liveUrl: string
  githubUrl: string
  toolsUsed: string[]
  prompt: string
}

export interface SocialLink {
  name: "YouTube" | "Instagram" | "GitHub"
  href: string
  handle: string
}

export const CHANNEL_INFO = {
  title: "Daily AI Lab",
  tagline: "Free AI apps & prompts—zero paywalls",
  socials: [
    {
      name: "YouTube",
      href: "https://youtube.com",
      handle: "@dailyailab",
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      handle: "@dailyailab",
    },
    {
      name: "GitHub",
      href: "https://github.com/Yazancoder",
      handle: "Yazancoder",
    },
  ] satisfies SocialLink[],
}

/**
 * Ordered newest first.
 * The first entry renders as the default Featured Drop; all remaining entries
 * appear in the searchable Previous Drops Archive (unless overridden by ?day=N).
 */
export const DAILY_DROPS: DailyDrop[] = [
  {
    dayNumber: 1,
    title: "AI Receipt & Bill Splitter",
    slug: "ai-receipt-bill-splitter",
    summary:
      "Snap or upload any restaurant or grocery receipt to extract every item, tax, and tip with Gemini AI, tap to assign shared or individual dishes to friends, and copy a clean split summary for WhatsApp.",
    liveUrl: "https://YOUR-DAY-1-VERCEL-URL.vercel.app",
    githubUrl: "https://github.com/Yazancoder/day-01-receipt-splitter",
    toolsUsed: ["Antigravity", "Gemini API", "Next.js", "Tailwind CSS", "Vercel"],
    prompt: `Build a mobile-first "AI Receipt & Bill Splitter" web app in Next.js (App Router), TypeScript, and Tailwind CSS using existing @/components/ui components and lucide-react icons.

Architecture & Security:
- Create a server-side Next.js API route at src/app/api/scan-receipt/route.ts that reads process.env.GEMINI_API_KEY and uses @google/genai (gemini-3.8-flash) with structured JSON output to parse uploaded receipt images.
- Support an optional x-custom-api-key header for user-provided Google AI Studio keys stored in localStorage.

Core Features:
1. Clean mobile-first dark zinc header (max-w-lg mx-auto) with emerald accents and an optional custom API key modal.
2. Drag-and-drop receipt upload with loading skeleton + 1-click "Load Demo Receipt" button, extracting items (name, quantity, unitPrice), tax, serviceCharge, and tip.
3. Quick-add people chips and tap-to-assign item splitting (splitting shared dishes equally) plus proportional tax/tip distribution.
4. Bottom per-person summary card with a one-click "Copy Split Summary" button formatted for WhatsApp.`,
  },
  {
    dayNumber: 0,
    title: "Smart QR Hub",
    slug: "smart-qr-hub",
    summary:
      "A mobile-first link and prompt hub built for viewers scanning QR codes from short-form videos. Launch the live app, inspect the source code, or copy the exact AI prompt used to build it in one tap.",
    liveUrl: "https://smart-qr-hub-sepia.vercel.app/?day=0",
    githubUrl: "https://github.com/Yazancoder/smart-qr-hub",
    toolsUsed: ["Antigravity", "Next.js", "shadcn/ui"],
    prompt: `Build a sleek, high-contrast mobile-first web app called "Daily AI Lab" that acts as a link and prompt hub for viewers scanning a QR code from my short-form videos.

Use a dark zinc/slate theme with crisp emerald or cyan accents, optimized to look like a native mobile app when viewed on phones (max-w-lg mx-auto).

Structure the main page into three clean sections:
1. Compact Header: Channel title, a short 1-line tagline ("Free AI apps & prompts—zero paywalls"), and small icon links for YouTube, Instagram, and GitHub.
2. Featured Drop Card: Shows "Day #0 — Smart QR Hub", a brief 2-sentence description, "Open Live App" primary button, "View GitHub Code" secondary button, and a collapsible/scrollable code box displaying the exact AI prompt with a one-click "Copy Prompt" button ("Copied!" state).
3. Previous Drops Archive: A searchable/filterable list below the featured card showing past daily apps with Day number badge, title, short summary, live link button, and a modal to copy each day's prompt.`,
  },
]
