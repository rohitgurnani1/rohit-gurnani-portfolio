import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "mew",
    title: "Mew",
    description:
      "Designed for iPhone Duo, Mew uses on-device AI to turn a slow blink into a journal entry in your cat’s voice.",
    longDescription:
      "Fold iPhone Duo so one page faces you and the other faces your cat. Pick up to three cues, add a note or photo, and get a playful reading in your cat’s voice. Mew uses Apple’s Foundation Models framework when available and falls back to hand-written readings. Photos and journal entries stay on your iPhone.",
    image: "/projects/mew.svg",
    techStack: ["iOS", "Swift", "SwiftUI", "Foundation Models"],
    featured: true,
  },
  {
    slug: "promptguard",
    title: "PromptGuard",
    description:
      "An LLM security evaluation and defense framework that detects prompt injection and benchmarks model robustness across GPT-4o-mini, GPT-5-mini, and more.",
    longDescription:
      "Built to systematically test LLM vulnerabilities with 8+ adversarial attack scenarios — instruction override, data exfiltration, jailbreaks — and custom metrics like Semantic Deviation Score, Leakage Severity Score, and Defense Precision/Recall.",
    image: "/projects/promptguard.webp",
    screenshotAlt:
      "PromptGuard evaluation settings with GPT-4o mini selected and the feature overview expanded.",
    techStack: ["Python", "LLMs", "Prompt Injection", "Evaluation", "OpenAI"],
    githubUrl: "https://github.com/rohitgurnani1/promptguard",
    featured: true,
  },
  {
    slug: "mcpguard",
    title: "MCPGuard",
    description:
      "An AI agent tool-call security firewall that intercepts sensitive actions, evaluates YAML policy rules, assigns risk scores, and returns allow, block, or approval_required.",
    longDescription:
      "Before an agent reads files, runs shell commands, sends email, or queries a database, MCPGuard evaluates the request against declarative policies, logs every decision to an audit trail, and supports human-in-the-loop approval — with 11 preset attack simulations and an optional OpenAI agent mode.",
    image: "/projects/mcpguard.webp",
    screenshotAlt:
      "MCPGuard allowing a simulated documentation search with a risk score of 10 out of 100.",
    techStack: ["Python", "FastAPI", "React", "YAML", "SQLite", "OpenAI"],
    githubUrl: "https://github.com/rohitgurnani1/mcpguard",
    featured: true,
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
