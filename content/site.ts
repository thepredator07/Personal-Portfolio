import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  // TODO(khubaib): set this to your real domain before deploying.
  // It drives canonical URLs, the sitemap and Open Graph tags.
  // Can also be overridden at build time with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Khubaib Rahman — Backend Engineer · Java & AI Agents",
  description:
    "Backend engineer at Jio Platforms building distributed systems in Java, Spring Boot and Kafka — and AI agent tooling: MCP servers, tool calling and EventProof, a benchmark that tests whether AI agents can fix Kafka incidents without corrupting data.",
  keywords: [
    "Khubaib Rahman",
    "Backend Engineer",
    "Distributed Systems",
    "Java",
    "Spring Boot",
    "Kafka",
    "AI Agents",
    "MCP",
    "LLM Evaluation",
    "Hybrid Cloud",
    "Workflow Orchestration",
    "Disaster Recovery",
    "Microservices",
  ],
};
