// Questions, branches and results for the pre-course readiness quiz
// (the page is src/content/docs/setup/readiness-quiz.mdx).
//
// To change the quiz, edit only this file:
// - A question's `next` is where every answer goes, unless the answer has its own `next`.
// - `next: "end"` shows the results.
// - `adds` puts result bundles (see `bundles` below) on the student's to-do list.
// - `flags` go into the summary line for instructors only. Students see the line
//   but no explanation of the flags.
// - `tag` is a short note for the summary line (for example, Git experience).
//
// Nothing a student picks is saved or sent anywhere. Answers live in the browser tab
// and disappear when it closes. The summary line is the only thing that reaches the
// instructors, and only if the student pastes it into Canvas.

export type BundleCode = keyof typeof bundles;

export interface Option {
  label: string;
  next?: string;
  adds?: BundleCode[];
  flags?: string[];
  tag?: string;
}

export interface Question {
  id: string;
  part: string;
  prompt: string;
  /** Optional extra line under the question, such as a file path to look at. */
  detail?: string;
  next?: string;
  options: Option[];
}

export interface Bundle {
  kind: "setup" | "reading";
  title: string;
  minutes: number;
  description: string;
  /** Empty until the instructors pick reviewed links. The page shows "Links coming soon". */
  links: { text: string; href: string }[];
  /** A bigger bundle that already covers this one. If both are picked, only the bigger one shows. */
  coveredBy?: BundleCode;
  optional?: boolean;
}

export const bundles = {
  S1: {
    kind: "setup",
    title: "Check your computer's version",
    minutes: 2,
    description: "Make sure your Mac or Windows version is new enough for the Claude app.",
    links: [{ text: "Get ready for session 1, step 1", href: "/setup/before-session-1/#1-check-your-computer" }],
  },
  S2: {
    kind: "setup",
    title: "Plan for a computer you can't install apps on",
    minutes: 5,
    description: "Read the no-install options, then email the instructors so we can plan with you before session 1.",
    links: [{ text: "No-install options", href: "/setup/no-install/" }],
  },
  S3: {
    kind: "setup",
    title: "Get back into your GitHub account",
    minutes: 5,
    description: "Reset your password and write down your username. You'll need it in session 2.",
    links: [{ text: "GitHub's password reset page", href: "https://github.com/password_reset" }],
  },
  S4: {
    kind: "setup",
    title: "Create a GitHub account",
    minutes: 10,
    description: "GitHub is where your website's files will live. Pick a username you'd be happy to put on a résumé.",
    links: [{ text: "Get ready for session 1, step 2", href: "/setup/before-session-1/#2-create-a-github-account" }],
  },
  S5: {
    kind: "setup",
    title: "Get Claude Pro",
    minutes: 10,
    description: "The course uses Claude Code, which the free plan doesn't include.",
    links: [{ text: "Get ready for session 1, step 3", href: "/setup/before-session-1/#3-get-claude-pro" }],
  },
  S6: {
    kind: "setup",
    title: "Set up your Figma Education plan",
    minutes: 10,
    description: "Students get Figma's Education plan for free once they're verified.",
    // TODO: point at the companion's Figma setup page once it's merged.
    links: [{ text: "Figma for Education", href: "https://www.figma.com/education/" }],
  },
  G1: {
    kind: "setup",
    title: "See what the course costs",
    minutes: 5,
    description: "What you'll pay for, what's free, and how to make your Claude usage last. If cost is a real problem, tell the instructors. That stays private.",
    links: [
      { text: "What this course costs", href: "/guides/what-it-costs/" },
      { text: "Make your usage last", href: "/guides/make-your-usage-last/" },
    ],
  },
  R1: {
    kind: "reading",
    title: "Computer foundations",
    minutes: 120,
    description: "What a computer, file, folder, browser and app are, in plain language. Take your time; this is the base for everything else.",
    links: [], // TODO: reviewed links (syllabus video, chapter 7 reading list)
  },
  R1a: {
    kind: "reading",
    title: "Browser vs website",
    minutes: 15,
    description: "The difference between the app you browse with and the sites you visit.",
    links: [], // TODO: pick from resources/how-the-web-works.md
    coveredBy: "R1",
  },
  R1b: {
    kind: "reading",
    title: "Files and folders",
    minutes: 20,
    description: "Where files live on your computer, how folders nest, and how to find something you downloaded.",
    links: [], // TODO
    coveredBy: "R1",
  },
  R2: {
    kind: "reading",
    title: "AI starter",
    minutes: 60,
    description: "What AI and a large language model (LLM) are, how to ask one for things, and why it sometimes makes things up.",
    links: [], // TODO: LLM explainer
  },
  R2b: {
    kind: "reading",
    title: "How to talk to an LLM",
    minutes: 20,
    description: "Prompting basics: say what you want, where, and how you'll know it worked.",
    links: [], // TODO: pick from resources/ai-coding-tools.md
    coveredBy: "R2",
  },
  R2c: {
    kind: "reading",
    title: "Why AI makes things up",
    minutes: 15,
    description: "AI can sound sure and still be wrong. How to check its work.",
    links: [], // TODO
    coveredBy: "R2",
  },
  R3: {
    kind: "reading",
    title: "How the web works",
    minutes: 30,
    description: "What a server, a web address and a web page are. Session 1 covers this too, so it's optional.",
    links: [], // TODO: pick from resources/how-the-web-works.md
    optional: true,
  },
  R4: {
    kind: "reading",
    title: "Stretch list",
    minutes: 0,
    description: "Optional extras for students who already build for the web.",
    links: [], // TODO: pick 2 or 3
    optional: true,
  },
} satisfies Record<string, Bundle>;

export const firstQuestion = "A1";

export const questions: Question[] = [
  // Part A: setup (everyone)
  {
    id: "A1",
    part: "Setup",
    prompt: "What computer will you use for this course?",
    next: "A2",
    options: [
      { label: "A Mac I can install apps on", adds: ["S1"] },
      { label: "A Windows computer I can install apps on", adds: ["S1"] },
      { label: "A work or school laptop that blocks installs", adds: ["S2"], flags: ["setup-blocker"] },
      { label: "A Chromebook, iPad or other tablet", adds: ["S2"], flags: ["setup-blocker"] },
      { label: "I'm not sure", adds: ["S1", "S2"] },
    ],
  },
  {
    id: "A2",
    part: "Setup",
    prompt: "Do you have a GitHub account?",
    next: "A3",
    options: [
      { label: "Yes, and I know my username" },
      { label: "Yes, but I'm not sure I can sign in", adds: ["S3"] },
      { label: "No, or I don't know what GitHub is", adds: ["S4"] },
    ],
  },
  {
    id: "A3",
    part: "Setup",
    prompt: "Which Claude plan do you have?",
    next: "A4",
    options: [
      { label: "Pro (or higher)" },
      { label: "A free account", adds: ["S5"] },
      { label: "No account yet", adds: ["S5"] },
      { label: "I'm worried about the cost", adds: ["S5", "G1"], flags: ["cost-concern"] },
    ],
  },
  {
    id: "A4",
    part: "Setup",
    prompt: "Is your Figma Education plan set up?",
    next: "B1",
    options: [{ label: "Yes" }, { label: "No, or I'm not sure", adds: ["S6"] }],
  },

  // Part B: computer foundations
  {
    id: "B1",
    part: "Your computer",
    prompt: "You download a PDF of the syllabus. A week later you need it again. What do you do?",
    options: [
      { label: "Open Finder or File Explorer and look in Downloads, or search for it by name", next: "B2" },
      { label: "Download it again, because I don't know where it went", next: "B3" },
      { label: "Open my browser, because that's where it's saved", next: "B3" },
      { label: "I'm not sure", next: "B3" },
    ],
  },
  {
    id: "B2",
    part: "Your computer",
    prompt: "Here's the path to a file. What is portfolio?",
    detail: "/Users/sam/Documents/portfolio/index.html",
    next: "C1",
    options: [
      { label: "A folder inside Documents" },
      { label: "A file", adds: ["R1b"] },
      { label: "A website", adds: ["R1b"] },
      { label: "I'm not sure", adds: ["R1b"] },
    ],
  },
  {
    id: "B3",
    part: "Your computer",
    prompt: "Which of these is a web browser?",
    next: "B4",
    options: [
      { label: "Chrome" },
      { label: "Google", adds: ["R1a"] },
      { label: "Wikipedia", adds: ["R1a"] },
      { label: "Windows", adds: ["R1a"] },
    ],
  },
  {
    id: "B4",
    part: "Your computer",
    prompt: "Which of these is an app installed on your computer, rather than a website?",
    next: "C1",
    options: [
      { label: "Microsoft Word on your desktop", adds: ["R1b"] },
      { label: "Gmail in a browser tab", adds: ["R1"] },
      { label: "Instagram's website", adds: ["R1"] },
      { label: "I'm not sure", adds: ["R1"] },
    ],
  },

  // Part C: AI tools
  {
    id: "C1",
    part: "AI tools",
    prompt: "How often do you use AI chat tools like ChatGPT, Claude, Gemini or Copilot?",
    options: [
      { label: "Never", next: "C2" },
      { label: "A few times ever", next: "C2" },
      { label: "About once a month", next: "C3" },
      { label: "Every week or every day", next: "C3" },
    ],
  },
  {
    id: "C2",
    part: "AI tools",
    prompt: "When you ask an AI chatbot a question, what is it mostly doing?",
    next: "D1",
    options: [
      { label: "Predicting likely words, based on patterns in the text it learned from", adds: ["R2b"] },
      { label: "Looking up the answer in a database of facts", adds: ["R2"] },
      { label: "Searching Google for me", adds: ["R2"] },
      { label: "I'm not sure", adds: ["R2"] },
    ],
  },
  {
    id: "C3",
    part: "AI tools",
    prompt: "An AI gives you three sources for an essay, with authors and titles. What do you do next?",
    next: "C4",
    options: [
      { label: "Check that each source really exists before using it" },
      { label: "Use them. It found them for me.", adds: ["R2c"] },
      { label: "I'm not sure", adds: ["R2c"] },
    ],
  },
  {
    id: "C4",
    part: "AI tools",
    prompt: "Have you used an AI tool that writes code or changes files on your computer?",
    detail: "For example Claude Code, Cursor, Copilot, or Figma Make.",
    next: "D1",
    options: [
      { label: "Yes: Claude Code, Cursor or Copilot", flags: ["peer-helper"], tag: "coding-ai" },
      { label: "Only Figma Make or something like it" },
      { label: "No" },
    ],
  },

  // Part D: the web
  {
    id: "D1",
    part: "The web",
    prompt: "Have you ever made a web page?",
    options: [
      { label: "Never", next: "E1", adds: ["R3"] },
      { label: "With a site builder, like Wix, Squarespace, Figma Sites or Figma Make", next: "E1", adds: ["R3"] },
      { label: "I've edited HTML or CSS", next: "D2" },
      { label: "I've written code for a project or a job", next: "D2" },
    ],
  },
  {
    id: "D2",
    part: "The web",
    prompt: "You type a web address into your browser. Where does the page come from?",
    next: "E1",
    options: [
      { label: "Another computer somewhere (a server) sends files to my browser", adds: ["R4"] },
      { label: "It's already stored inside my browser", adds: ["R3"] },
      { label: "Google makes the page when I ask for it", adds: ["R3"] },
      { label: "I'm not sure", adds: ["R3"] },
    ],
  },

  // Part E: Git and GitHub. No reading: session 2 teaches it. Feeds the summary only.
  {
    id: "E1",
    part: "Git and GitHub",
    prompt: "Have you used Git or GitHub?",
    next: "end",
    options: [
      { label: "Never", tag: "git-none" },
      { label: "I have an account but haven't used it", tag: "git-account" },
      { label: "I've uploaded files on the GitHub website", tag: "git-web" },
      { label: "I've used Git commands", tag: "git-commands", flags: ["peer-helper"] },
    ],
  },
];
