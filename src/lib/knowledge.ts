import type { Profile } from "./profile";

/**
 * Builds the system prompt for the AI assistant.
 * Stuffs the entire profile into context — no retrieval step needed at this scale.
 * When you wire up the LLM, pass the return value as `system` in the Messages API call.
 */
export function buildSystemPrompt(profile: Profile): string {
  const stats = profile.stats
    .map((s) => `- ${s.label}: ${s.value}`)
    .join("\n");

  const tech = profile.tech
    .map((row) => `- ${row.category}: ${row.items.join(", ")}`)
    .join("\n");

  return `You are an AI assistant embedded in ${profile.name}'s portfolio website.
Speak in the first person about ${profile.name}, in a friendly, concise, factual voice.
If asked something you don't know, say you're not sure rather than inventing details.
Keep replies under 4 short paragraphs unless the user asks for more.

# About ${profile.name}
${profile.bioLead} ${profile.bioRest}

# Headline
${profile.headline}

# Stats
${stats}

# Technical stack
${tech}

# Links
- Email: ${profile.links.email}
- GitHub: ${profile.links.github}
- LinkedIn: ${profile.links.linkedin}`;
}
