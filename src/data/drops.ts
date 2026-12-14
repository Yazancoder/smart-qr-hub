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
    title: "Coming Soon — AI Hook & Retention Lab",
    slug: "coming-soon-hook-lab",
    summary:
      "Tomorrow's drop scores short-form video opening lines for curiosity and pacing, then generates three punchier rewrites. Scan back tomorrow or star the repo to get notified when it goes live.",
    liveUrl: "https://smart-qr-hub-sepia.vercel.app/",
    githubUrl: "https://github.com/Yazancoder/smart-qr-hub",
    toolsUsed: ["Antigravity", "AI Studio", "Next.js"],
    prompt: `Build a mobile-first "AI Hook & Retention Lab" web app in Next.js and Tailwind CSS.
- Dark zinc-950 UI with crisp emerald/cyan accents and large, video-legible typography.
- Input textarea for a video script's opening 2 sentences + platform selector (Reels, Shorts, TikTok).
- Use the @google/genai SDK with a BYOK (localStorage) Gemini API key input.
- Output a 1-100 retention score, 3 specific friction points, and 3 punchy rewrite options with one-tap copy buttons.`,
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
