export const site = {
  name: "Daksh Thakurani",
  location: "Vadodara, Gujarat, India",
  email: "thakurwanidakshh@gmail.com",
  education: {
    program: "Bachelor of Computer Applications",
    school: "Maharaja Sayajirao University, Vadodara",
    years: "2024–2028",
    cgpa: "8.9/10",
  },
  social: [
    {
      label: "GitHub",
      href: "https://github.com/offsideDebugger",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dakshh-thakurwani-59673a347",
    },
    {
      label: "Email",
      href: "mailto:thakurwanidakshh@gmail.com",
    },
  ],
  technologies: [
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Playwright",
    "Tailwind CSS",
    "Zustand",
    "Recharts",
  ],
} as const;

export type Project = {
  name: string;
  summary: string;
  problem: string;
  implementation: string;
  technologies: readonly string[];
  links: {
    github: string;
    live: string;
  };
};

export const projects: readonly Project[] = [
  {
    name: "TraceLens",
    summary: "AI-assisted log ingestion and investigation platform",
    problem:
      "Application logs can be noisy and difficult to investigate. Developers need a way to process structured logs, identify recurring errors, and turn raw events into actionable incident insights.",
    implementation:
      "TraceLens ingests JSONL/NDJSON log files and processes them asynchronously through BullMQ and Redis using dedicated background workers. Events are validated, batch-processed, and persisted in PostgreSQL. Fingerprint-based error grouping and time-based analysis help identify recurring issues. Groq API powers AI-assisted investigations, turning log evidence into structured analysis, highlighting missing evidence, and suggesting further investigation steps.",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "BullMQ",
      "Groq API",
      "Docker",
    ],
    links: {
      github: "https://github.com/offsideDebugger/traceLens",
      live: "",
    },
  },
  {
    name: "Offsyde",
    summary: "Website debugging and audit tool",
    problem:
      "Inspecting a live site for frontend and backend issues across routes is slow and inconsistent when done by hand.",
    implementation:
      "Offsyde crawls a site and runs automated audits. Route analysis and UI testing use Playwright with Sparticuz Chromium for headless checks. A reporting layer aggregates audit metrics and route-level diagnostics into shareable reports.",
    technologies: [
      "Next.js",
      "Playwright",
      "Sparticuz Chromium",
      "Zustand",
      "Tailwind CSS",
    ],
    links: {
      github: "https://github.com/offsideDebugger/Offsyde-Debuggee",
      live: "https://offsyde.vercel.app",
    },
  },
  {
    name: "BucksBunny",
    summary: "Expense tracking and invoice tool",
    problem:
      "Personal and small-scale billing needs a single place to watch balances, understand spending, and produce structured invoices.",
    implementation:
      "BucksBunny calculates balances in real time and presents financial summaries. Spending patterns are visualized with Recharts. A custom invoice generator outputs printable layouts for structured billing.",
    technologies: ["Next.js", "Tailwind CSS", "Recharts"],
    links: {
      github: "https://github.com/offsideDebugger/Saas",
      live: "https://bucks-bunny.vercel.app",
    },
  },
  {
    name: "NoteGenix",
    summary: "Academic resource platform",
    problem:
      "Students need a reliable place to find university notes organized by academic year, semester, and subject, especially during exam periods when resources are scattered across drives and chats.",
    implementation:
      "NoteGenix catalogs 36 subjects and 276+ academic resources with embedded Google Drive document previews, direct and shareable subject URLs, and a responsive interface. Community contributions and issue reporting run through GitHub, and the platform has been maintained for about two years with recurring traffic during examination periods.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI",
    ],
    links: {
      github: "https://github.com/offsideDebugger/NoteGenixV2",
      live: "https://www.notegenix.website/",
    },
  },
];
