import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/data";

// AI crawlers — search assistants and training crawlers alike — are
// explicitly allowed, with rules IDENTICAL to the wildcard group.
// Robots.txt groups do not merge: a bot with its own group ignores the
// wildcard group entirely, so a per-bot group that differs in any way
// (for example, missing the /api/ disallow) reads as an inconsistent
// AI bot policy to site auditors. One shared policy avoids that.
const AI_BOTS = [
  // AI search / assistant crawlers
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-Web",
  "MistralAI-User",
  "YouBot",
  "Diffbot",
  // AI training crawlers (allowed — the site wants AI discoverability)
  "GPTBot",
  "Google-Extended",
  "anthropic-ai",
  "Cohere-ai",
  "CCBot",
  "Bytespider",
  "Meta-ExternalAgent",
  "Applebot-Extended",
  "AI2Bot",
  "Timpibot",
  "omgili",
  "ImagesiftBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: AI_BOTS,
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
