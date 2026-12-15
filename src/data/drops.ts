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
    dayNumber: 4,
    title: "CaptionFlow AI",
    slug: "captionflow-ai",
    summary:
      "Extract YouTube closed captions (.SRT, .VTT, .TXT) in seconds—or auto-transcribe captionless audio/video with Gemini AI.",
    liveUrl: "https://day-04-captionflow-ai.vercel.app/",
    githubUrl: "https://github.com/Yazancoder/day-04-captionflow-ai",
    toolsUsed: ["YouTube", "Subtitles", "Transcription", "Gemini AI", "Next.js"],
    prompt: `Build a production-grade Next.js (App Router) + TypeScript + Tailwind CSS web application called **CaptionFlow AI**—a fast YouTube Closed Caption Extractor & AI Fallback Transcriber.

1. **Primary Fast Path (YouTube CC Extraction):** Accept any YouTube URL and optional target language (\`Auto / Original\`, \`English\`, \`Arabic\`, \`Spanish\`, \`French\`). Create \`/api/extract\` to fetch video metadata (title, channel, thumbnail, duration) and existing manual/auto-generated captions via \`youtube-transcript-plus\`. If captions exist, return structured timestamped segments immediately with a \`Source: Official / Auto YouTube CC\` badge.
2. **AI Fallback Path (Missing CC or Audio/Video Upload):** When a video has no captions or the user switches to the "Upload Audio / Video" tab (\`.mp3\`, \`.wav\`, \`.m4a\`, \`.mp4\`, \`.webm\` up to 20MB), route the media to \`/api/transcribe\` using \`@google/genai\` (\`gemini-2.5-flash\`) with \`inlineData\` and Structured Outputs (\`responseSchema\`) to generate accurate timestamped segments (\`startSeconds\`, \`endSeconds\`, \`text\`).
3. **AI Post-Processing Studio:** Powered by \`gemini-2.5-flash\`, add one-click actions to **Clean & Punctuate**, **Translate Captions** (English <-> Arabic while preserving exact timestamps), and generate **Smart Summary & Clickable Chapters**.
4. **Exports & UI:** Provide instant client-side \`.SRT\`, \`.VTT\`, and \`.TXT\` (timestamped or plain text) downloads, one-click copy, inline segment editing, live transcript search, and server-side \`GEMINI_API_KEY\` security.`,
  },
  {
    dayNumber: 3,
    title: "AI Lecture & Study Engine",
    slug: "ai-lecture-study-engine",
    summary:
      "Paste any YouTube transcript, lecture, or messy notes to instantly generate structured study notes, interactive active-recall flashcards, and a graded practice quiz powered by Gemini AI.",
    liveUrl: "https://day-03-study-engine.vercel.app/",
    githubUrl: "https://github.com/Yazancoder/day-03-study-engine",
    toolsUsed: ["Antigravity", "Gemini API", "Next.js", "Tailwind CSS", "Vercel"],
    prompt: `Build a complete, production-grade, mobile-first "AI Lecture & Study Engine" web app using Next.js (App Router), React, TypeScript (strict mode), Tailwind CSS, lucide-react, and existing @/components/ui primitives (button, card, badge, input, tabs, dialog).

1. Backend API Route & Strict Gemini Structured Output (src/app/api/generate-study-kit/route.ts)
Use the official @google/genai SDK (GoogleGenAI) with model gemini-3.8-flash.

Read the API key from req.headers.get("x-custom-api-key") || process.env.GEMINI_API_KEY. If neither exists, return HTTP 401 with { error: "Missing Gemini API key. Add your free key in Settings." }.

Validate the POST JSON body (sourceText and difficulty: "Beginner" | "Intermediate" | "Exam-Prep"): require sourceText to be at least 60 characters and at most 35,000 characters, returning HTTP 400 with a clear validation message otherwise.

Enforce Structured JSON Output via config.responseMimeType = "application/json" and config.responseSchema (using Type from @google/genai) matching this exact TypeScript contract:

export interface StudyConcept {
  term: string;
  definition: string; // Clear 1-2 sentence explanation
  example: string; // Concrete real-world example or analogy
}

export interface Flashcard {
  id: string;
  front: string; // Concise question or prompt
  back: string; // Crisp, memorable answer
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string]; // Exactly 4 choices
  correctIndex: number; // Integer 0 to 3
  explanation: string; // Why the correct answer is right
}

export interface StudyKitResult {
  topicTitle: string;
  estimatedReadMinutes: number;
  tldrSummary: string; // 3-4 sentence executive synthesis
  keyTakeaways: string[]; // 5-6 high-yield bullet points
  coreConcepts: StudyConcept[]; // 4-6 key terms with definitions & examples
  flashcards: Flashcard[]; // 6 active-recall flashcards
  quiz: QuizQuestion[]; // 5 multiple-choice questions calibrated to requested difficulty
}

Wrap the Gemini call in a try/catch block handling rate limits (429), invalid keys (400/403), and network errors gracefully with clean JSON { error: string } responses.

2. Mobile-First UI & UX (src/app/page.tsx + clean modular components in src/components/)
Layout & Theme: High-contrast dark zinc palette (bg-zinc-950 text-zinc-100, max-w-lg mx-auto px-4 pb-20) with crisp violet/emerald accents and large, video-legible typography (text-base body, min-h-11 buttons).

Sticky Compact Header:

App icon + title "AI Study Engine" and 1-line subtitle "Turn any transcript, article, or notes into notes, flashcards & a quiz".

Settings gear icon button opening a clean Dialog where users can optionally paste their own free Google AI Studio API key (localStorage key custom_gemini_api_key), save, or clear it, with a direct link to aistudio.google.com.

Source Input Panel:

Top utility bar with "Load Sample Lecture" button (populates a rich ~250-word lecture excerpt on How Modern AI Agents & Tool Calling Work so 1-click demos look super relevant) and "Clear" button.

Clean textarea for pasting lecture transcripts, YouTube transcripts, or study notes with a live character counter and difficulty selector pills (Beginner, Intermediate, Exam-Prep).

Prominent full-width "Generate Study Kit" button with multi-stage loading feedback ("Extracting core concepts...", "Building active-recall flashcards...", "Crafting practice quiz...") and disable guard while loading.

Persist draft input and latest generated StudyKitResult in localStorage so refreshes never lose progress.

Interactive 3-Tab Study Workspace (Smoothly scrolls into view on generation):

Tab 1 — Smart Notes: Displays topicTitle, tldrSummary card, Key Takeaways checklist, and Core Concepts accordion/cards showing term, definition, and example badge—plus a 1-click "Copy Markdown Notes" button (Copied! confirmation) formatted cleanly for Notion or Obsidian.

Tab 2 — Flashcards (1 / 6): Interactive flip/reveal card with smooth state toggle between Question (Front) and Answer (Back), Previous / Next buttons, a "Mark Mastered" toggle, and a progress counter.

Tab 3 — Practice Quiz: Interactive 5-question multiple-choice quiz where tapping an option immediately highlights right (emerald) vs. wrong (rose) answers, reveals the explanation box, tracks live score (X / 5), and includes a "Retry Quiz" button at the end.

3. Documentation & Self-Verification
Replace README.md completely with a tailored, professional README for Day #3 — AI Lecture & Study Engine detailing features, architecture, tech stack, .env.local setup (GEMINI_API_KEY), local run commands, and Vercel deployment steps.

Run npm run build (or pnpm build) after generating all files and fix any TypeScript, ESLint, or Next.js build errors before finishing so the app compiles cleanly with zero errors.`,
  },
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
