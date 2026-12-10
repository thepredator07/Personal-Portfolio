import type { Profile } from "./types";

export const profile: Profile = {
  name: "Khubaib Rahman",
  initials: "KR",
  role: "Backend Engineer",
  focus: ["Java", "Spring Boot", "Kafka", "Distributed Systems", "AI Agents & MCP"],
  statement:
    "I build backend systems that stay correct when a dependency, a callback or an entire site fails — and now I test whether AI agents can keep them that way.",
  summary:
    "Backend engineer at Jio Platforms, building the distributed backend of a hybrid-cloud disaster-recovery platform in Java, Spring Boot and Kafka: long-running async workflows across service boundaries, high-throughput validation pipelines and event-driven state propagation. I own releases and on-call. On the AI side I build agent tooling the same way — an MCP-based log retrieval platform at work, and EventProof, an open-source benchmark that tests whether AI agents can fix a production Kafka incident without corrupting data.",
  location: "Navi Mumbai, India",
  email: "khubaibrahman07@gmail.com",
  careerStart: "2023-10-01",
  resume: "/resume.pdf",
  openTo: [
    "Backend engineering",
    "Distributed systems",
    "Cloud infrastructure & reliability",
    "AI agent infrastructure & evaluation",
    "Hard technical problems",
  ],
  // Every number here comes straight from the resume. Keep it that way.
  highlights: [
    { value: "12.8×", label: "validation throughput", direction: "up", source: "JMeter" },
    { value: "~90%", label: "validation latency", direction: "down", source: "JMeter" },
    { value: "60%", label: "cluster-sync failures", direction: "down" },
    { value: "350k+", label: "events checked in EventProof", source: "EventProof" },
  ],
  // Capability areas, phrased the way platform/infra teams hire for them.
  // Each one is backed by a project on the site.
  domains: [
    "Hybrid cloud platforms",
    "Distributed workflow orchestration",
    "Event-driven architecture",
    "Resilience & disaster recovery",
    "High-throughput, concurrent APIs",
    "AI agent tooling & evaluation",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/thepredator07", icon: "github", handle: "thepredator07" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/khubaib-rahman-60525418b/",
      icon: "linkedin",
      handle: "khubaib-rahman",
    },
    { label: "LeetCode", href: "https://leetcode.com/khubaibrahman07/", icon: "leetcode", handle: "khubaibrahman07" },
    { label: "Email", href: "mailto:khubaibrahman07@gmail.com", icon: "mail", handle: "khubaibrahman07@gmail.com" },
  ],
};
