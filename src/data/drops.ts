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
    dayNumber: 2,
    title: "ATS Resume & Job Match Optimizer",
    slug: "ats-resume-optimizer",
    summary:
      "Paste your resume and any target job description to get an instant ATS match score, missing keyword gaps, and quantified bullet-point rewrites powered by Gemini AI.",
    liveUrl: "https://day-02-resume-optimizer.vercel.app/",
    githubUrl: "https://github.com/Yazancoder/day-02-resume-optimizer",
    toolsUsed: ["Antigravity", "Gemini API", "Next.js", "Tailwind CSS", "Vercel"],
    prompt: `Build a mobile-first "ATS Resume & Job Match Optimizer" web app in Next.js (App Router), TypeScript, and Tailwind CSS using existing \`@/components/ui\` components and \`lucide-react\` icons.

### Architecture & Security
- Create a server-side Next.js API route at \`src/app/api/optimize-resume/route.ts\` that reads \`process.env.GEMINI_API_KEY\` (never expose the key client-side) and uses the \`@google/genai\` SDK (\`gemini-3.8-flash\`) with structured JSON output.
- Also support an optional \`x-custom-api-key\` header so users can optionally enter their own free Google AI Studio key in a subtle header modal (stored in \`localStorage\`).
- Return clear, friendly error messages if the request fails or hits a rate limit.

### Design & Core Features
- **Clean Mobile-First Header:** High-contrast dark zinc theme (\`max-w-lg mx-auto\`) with cyan/emerald accents, app title, 1-line subtitle ("Check your ATS match score & rewrite weak resume bullets in seconds"), and a subtle gear icon for optional custom API key override.
- **Dual Input Tabs, File Upload & 1-Click Sample Data:**
  - Clean Tabs or stacked textareas for "Your Resume" and "Target Job Description", plus a prominent "Load Sample Resume & JD" button for instant 1-click testing during demos.
  - Support uploading resume files (\`.txt\`, \`.doc\`/\`.docx\`, and \`.pdf\`) and extracting their text into the resume input.
- **Structured AI Analysis Output:**
  - **ATS Match Score Card:** Visual score (0–100%) with a color-coded status badge and a 2-sentence executive verdict.
  - **Missing Keywords Section:** Red/amber badges listing high-impact skills/keywords found in the job description but missing from the resume.
  - **Selectable Bullet Point Rewrites:** 3–4 before-and-after cards showing the original weak resume bullet vs. an action-verb, metrics-driven rewrite tailored to the job description. Include a 1-click "Copy" button on each card, a "Copy All Rewrites" button, and selection/apply controls so the user can choose which suggested changes to apply (or keep unchanged) to their resume.
- **Export Updated Resume:** Add export buttons to download the updated resume (with only the selected/applied rewrites) as a \`.docx\` or \`.pdf\` file.

### Custom Project README
- Replace the generic starter \`README.md\` with a clean, project-specific \`README.md\` tailored to this ATS Resume & Job Match Optimizer—including an overview, key features, tech stack, required \`.env.local\` setup (\`GEMINI_API_KEY\`), and local run instructions.`,
  },
  {
    dayNumber: 1,
    title: "AI Receipt & Bill Splitter",
    slug: "ai-receipt-bill-splitter",
    summary:
      "Snap or upload any restaurant or grocery receipt to extract every item, tax, and tip with Gemini AI, tap to assign shared or individual dishes to friends, and copy a clean split summary for WhatsApp.",
    liveUrl: "https://day-01-receipt-splitter-nine.vercel.app/",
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
