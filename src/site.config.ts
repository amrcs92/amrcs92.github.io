/** Deployed at the root of https://amrashraf.dev (repo amrcs92/amrcs92.github.io), so there is no base path. */
export const basePath = "";
export const siteUrl = "https://amrashraf.dev";

/** Prefix a file in /public with the base path (plain <img>/<a> don't add it on their own). */
export const asset = (path: string) => `${basePath}${path}`;

export const links = {
  github: "https://github.com/amrcs92",
  linkedin: "https://www.linkedin.com/in/amrashrafserageldin92",
  youtube: "https://www.youtube.com/@amrashrafserageldin",
  email: "mailto:amrcs1992@gmail.com",
  emailText: "amrcs1992@gmail.com",
  cv: asset("/cv/amr-ashraf-serag-eldin-cv.pdf"),
};

/** View counts and the subscriber count come from src/youtube-stats.json (npm run yt-stats). Videos with at least this many views show their count. */
export const viewsBadgeFrom = 1000;

/** YouTube videos on programming and tech, newest first (no gaming). The first one is featured, described by `videos.latestDesc` in the messages. Thumbnails: /videos/{id}.webp, 16:9. */
export const videos: { id: string; title: string; length: string }[] = [
  { id: "fYgewVJJ-Yw", title: "Laravel Rust Is 18× Faster. But That's Not the Real Story", length: "13:02" },
  { id: "mmpwSxxsJVs", title: "How to Study Advanced Laravel (The Way Seniors Actually Learned It)", length: "10:41" },
  { id: "YTUAyAKs5mM", title: "I Made This Whole Video with Claude. Here's How.", length: "8:12" },
  { id: "MKD0owQHMmY", title: "I Built an Invoicing App for Businesses Paid in Installments (Full Tour)", length: "3:56" },
  { id: "PGyADqEDJLU", title: "I Built a Windows App So I Never Hit My Claude Limit Blind", length: "7:47" },
  { id: "8g8dZRrNlOU", title: "USB-C Doesn't Mean Fast Charging: Check This Before You Buy", length: "0:39" },
  { id: "py0eB6iO38c", title: "AI Skills, MCP, Connectors & Plugins Explained — The New Way to Use AI", length: "8:07" },
  { id: "4BOMkZSlLRE", title: "HTTPS Explained: How Two Strangers Agree on a Secret", length: "8:56" },
  { id: "yJQib0649Cs", title: "What REALLY Happens When You Press Enter? (URL to Web Page, Explained)", length: "8:19" },
  { id: "9MKsj5Hbflg", title: "What Happens When You Press Enter? (Explained Simply, No Tech Needed)", length: "4:04" },
  { id: "kiOWb290oNQ", title: "Cartopia: an online store built with Laravel, Vue and Filament (90-second tour)", length: "1:31" },
  { id: "6Zz4IZbI_J0", title: "Stop Missing Your Meds: Fakkerni | فكرني لتنظيم مواعيدك", length: "1:14" },
];

/** YouTube Shorts, newest first (the page shows them most viewed first). Thumbnails: /videos/{id}.webp, 9:16. */
export const shorts: { id: string; title: string }[] = [
  { id: "EyNEf7VxRKQ", title: "Laravel Just Went Rust (18× Faster)" },
  { id: "DVHylSiNUDg", title: "This Laravel Bug Lost 1 Cent on 38 Bookings" },
  { id: "bCOoIThe-bk", title: "Why Your Videos Look Cheap: 7 Rules to Look Pro" },
  { id: "iwKfO8WVyiI", title: "Who Still Owes You Money? This App Answers in One Look" },
  { id: "s1oq8qTybTg", title: "I Built an App So I Never Hit My Claude Limit Blind" },
  { id: "9vg4gziMo9g", title: "5 Visual Studio Code Shortcuts You'll Use Every Day" },
  { id: "2A8ZfYvMBeQ", title: "Why Is Your App Slow? 1 Missing Database Index (MySQL & PostgreSQL)" },
  { id: "ZKRuA8aKl90", title: "AI Is Evolving: Skills, MCP, Connectors & Plugins Explained" },
  { id: "gTIG4PoSeXE", title: "Never Put API Keys in Your Code (Do This Instead)" },
  { id: "ku0UOCbWTnI", title: "Windows Has Hidden Desktops (Win + Ctrl + D)" },
  { id: "4RJ6rSuNoGg", title: "Make Your Reminders Talk!" },
  { id: "FgBQkBeZVHo", title: "4 Reminders at the Same Minute? No Problem!" },
  { id: "32FJ2KVgToE", title: "Never Miss a Dose Again: Daily Pill Tracker" },
  { id: "MU5yKFGmDik", title: "Need More Than a 10-Minute Snooze?" },
  { id: "fqztueRgF8E", title: "Set It Once, Repeat It Your Way" },
  { id: "Vc1N-BPxywo", title: "Alarms That Talk, Repeat & Track Your Meds!" },
  { id: "mW09vW4ek3g", title: "Windows 11 Has a Hidden Screen Recorder (Win+Shift+R)" },
  { id: "1LG49eXygl4", title: "6 Secret Steps Your Browser Takes in Under a Second" },
  { id: "pQQJspgfuik", title: "DON'T Buy a Used Laptop Until You Do These 3 Checks (Part 2)" },
  { id: "hB8Ui2CsKF8", title: "DON'T Buy a Used Laptop Until You Run This Command" },
  { id: "xhaVLiQrC1A", title: "I Cloned My Own Voice With AI. Here's How Scammers Use It" },
  { id: "_vy0xXwrLLs", title: "Monolith vs Microservices: The Hidden Cost of Splitting Your App" },
  { id: "yoS5cjrAbaY", title: "5 Hidden Tech Tricks That Make Life SO Much Easier" },
  { id: "ZjdzW9p2rac", title: "5 Windows Shortcuts You Didn't Know You Needed" },
];

/** Each app has its own public site; its latest release carries the APK (the app repos themselves are private). */
const apk = (repo: string, file: string) => `https://github.com/amrcs92/${repo}/releases/latest/download/${file}`;

export type ProjectId = "cartopia" | "mizan" | "dawa2" | "fakkerni" | "zukhr" | "claude-usage-tray";

/** A Google Play listing, with the store page in the reader's language. */
export const playStore = (pkg: string, lang: string) => `https://play.google.com/store/apps/details?id=${pkg}&hl=${lang}`;

/** `apk` is the main button: a download (an .exe when `kind` is "exe"), a video tour when `kind` is "video", the Play package name when `kind` is "play", or none when `kind` is "site", where the project site in `view` is the main button, or "soon", a "Coming soon to Google Play" label in its place; `view` is the project site, or the source repo when `code` is set. */
export const projectLinks: Record<ProjectId, { apk?: string; kind?: "exe" | "video" | "play" | "site" | "soon"; code?: boolean; view?: { en: string; ar: string } }> = {
  cartopia: {
    apk: "https://youtu.be/kiOWb290oNQ",
    kind: "video",
    code: true,
    view: { en: "https://github.com/amrcs92/cartopia", ar: "https://github.com/amrcs92/cartopia" },
  },
  mizan: {
    apk: "https://youtu.be/MKD0owQHMmY",
    kind: "video",
    view: { en: `${siteUrl}/mizan-site/`, ar: `${siteUrl}/mizan-site/ar/` },
  },
  dawa2: {
    apk: apk("dawa2-site", "dawa2.apk"),
    view: { en: `${siteUrl}/dawa2-site/`, ar: `${siteUrl}/dawa2-site/ar/` },
  },
  fakkerni: {
    apk: "com.amrcs92.fakkerni",
    kind: "play",
    view: { en: `${siteUrl}/fakkerni-site/`, ar: `${siteUrl}/fakkerni-site/ar/` },
  },
  zukhr: {
    kind: "soon",
    view: { en: `${siteUrl}/zukhr-site/en/`, ar: `${siteUrl}/zukhr-site/` },
  },
  "claude-usage-tray": {
    apk: "https://github.com/amrcs92/claude-usage-tray/releases/latest/download/ClaudeUsageTray.exe",
    kind: "exe",
    code: true,
    view: { en: "https://github.com/amrcs92/claude-usage-tray", ar: "https://github.com/amrcs92/claude-usage-tray" },
  },
};

/** The Featured work tabs, in order, and the tab each project is under. */
export const projectTypes = ["web", "mobile", "desktop"] as const;
export type ProjectType = (typeof projectTypes)[number];
export const projectType: Record<ProjectId, ProjectType> = { cartopia: "web", mizan: "web", dawa2: "mobile", fakkerni: "mobile", zukhr: "mobile", "claude-usage-tray": "desktop" };

export const shotSize: Record<ProjectId, [number, number]> = { cartopia: [1200, 750], mizan: [1200, 750], dawa2: [540, 1125], fakkerni: [540, 1200], zukhr: [540, 960], "claude-usage-tray": [364, 541] };
export const shotNames: Record<ProjectId, [string, string]> = { cartopia: ["shop", "checkout"], mizan: ["dashboard", "invoice-detail"], dawa2: ["today", "alarm"], fakkerni: ["home", "medication"], zukhr: ["home", "reader"], "claude-usage-tray": ["dashboard", "dashboard-high"] };

/** Web projects: landscape .webp screens. "en" when the UI is English only, "both" when there are screens per language. */
export const wideShots: Partial<Record<ProjectId, "en" | "both">> = { cartopia: "en", mizan: "both" };

/** Phone apps with one UI language: their screens are shown on both pages. */
export const shotLangOnly: Partial<Record<ProjectId, "en" | "ar">> = { zukhr: "ar" };

/** Screens saved as .webp; the rest are .png. */
export const webpShots: ProjectId[] = ["cartopia", "mizan", "zukhr"];
