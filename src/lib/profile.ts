export type Stat = { value: string; label: string };
export type TechRow = { category: string; items: string[] };
export type SuggestedPrompt = string;

export type Profile = {
  initials: string;
  glyph: string;
  name: string;
  headline: string;
  bioLead: string;
  bioRest: string;
  stats: Stat[];
  tech: TechRow[];
  links: {
    email: string;
    github: string;
    linkedin: string;
    site?: { label: string; href: string };
  };
  terminal: {
    title: string;
    welcomeLine: string;
    suggestions: SuggestedPrompt[];
  };
};

export const profile: Profile = {
  initials: "JM",
  glyph: "◇",
  name: "Josif Mitsanski",
  headline: "AI Engineer · BSc ICT & AI",
  bioLead: "TODO one-sentence hook.",
  bioRest:
    "TODO 2–4 sentences: what you build, what you specialize in, what kinds of problems you've solved. Keep it factual — real numbers only.",
  stats: [
    { value: "1+ year", label: "EXPERIENCE" },
    { value: "Fontys University of Applied Sciences", label: "STUDYING" },
    { value: "AI Engineering & Automation", label: "FOCUS" },
    { value: "22", label: "AGE" },
  ],
  tech: [
    { category: "AI", items: ["TODO", "TODO", "TODO"] },
    { category: "ML & Research", items: ["TODO", "TODO"] },
    { category: "Cloud & Infra", items: ["TODO", "TODO"] },
    { category: "Full-Stack", items: ["TODO", "TODO"] },
  ],
  links: {
    email: "josifmitsanski@gmail.com",
    github: "https://github.com/neverlinked",
    linkedin: "https://www.linkedin.com/in/josif-mitsanski-497a41214/",
  },
  terminal: {
    title: "josif's ai terminal v0.1",
    welcomeLine:
      "I'm Josif's AI assistant. Ask about his projects, stack, or experience.",
    suggestions: [
      "What does Josif work on?",
      "Walk me through a recent project",
      "What's Josif's tech stack?",
    ],
  },
};
