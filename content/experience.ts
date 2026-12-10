import type { Experience } from "./types";

/** Newest first. */
export const experience: Experience[] = [
  {
    company: "Jio Platforms Limited",
    title: "Software Development Engineer 1",
    start: "2024-12",
    end: "present",
    location: "Navi Mumbai",
    team: "CloudXP — hybrid cloud & disaster recovery",
    domains: ["Hybrid cloud", "Disaster recovery", "Workflow orchestration", "AI agent tooling"],
    summary:
      "Backend for an enterprise hybrid-cloud platform and its Disaster-Recovery-as-a-Service product: validation pipelines, async workflow orchestration, cloud onboarding and internal AI-assisted tooling across 20+ microservices. I own releases, monitoring, alerting and on-call.",
    systems: [
      { name: "Rule-driven async validation engine", project: "async-validation-framework" },
      { name: "Cluster Sync workflow orchestration", project: "mongodb-cluster-sync" },
      { name: "MCP-based log retrieval platform", project: "log-retrieval-tooling" },
      { name: "Cloud subscription onboarding", project: "cloud-subscription-onboarding" },
    ],
    highlights: [
      "Owned the design and rollout of a rule-driven asynchronous validation engine that pre-validates inputs from multiple external APIs — 12.8× throughput via parallel rule execution, in-memory correlation and JDBC batch updates, reducing downstream errors by 25% and validation latency by ~90% (validated via JMeter).",
      "Took ownership of MongoDB Cluster Sync with a pluggable async orchestration framework in Java/Spring Boot, moving workflow state into the owning service and removing a centralized CMDB dependency from the orchestration path — 60% fewer sync failures and no single point of failure across 8+ services.",
      "Built and maintain an internal MCP-based log retrieval platform in Java/Spring Boot that centralizes Kubernetes and database logs from 20+ microservices, reducing debugging time by ~30% for ~200 engineers.",
      "Led design and delivery of enterprise cloud subscription onboarding for Azure HCI, OpenShift and private clouds across Order Management, Camunda and a cloud-validation service — validation, discovery, state transitions and failure compensation over 8+ services with Spring Boot, OpenFeign and async callbacks.",
      "Conduct code reviews and design docs, mentor trainees, and own releases, monitoring, alerting and on-call.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "MCP",
      "Camunda",
      "OpenFeign",
      "CompletableFuture",
      "JDBC",
      "MongoDB",
      "Kubernetes",
      "Azure",
      "JMeter",
    ],
    impact: [
      { value: "12.8×", label: "validation throughput", direction: "up" },
      { value: "~90%", label: "validation latency", direction: "down" },
      { value: "60%", label: "sync failures", direction: "down" },
      { value: "~30%", label: "debugging time", direction: "down" },
    ],
  },
  {
    company: "Jio Platforms Limited",
    title: "Graduate Engineer Trainee",
    start: "2023-10",
    end: "2024-11",
    location: "Navi Mumbai",
    team: "CloudXP — disaster recovery",
    domains: ["Disaster recovery", "Event-driven systems"],
    summary:
      "Disaster-Recovery-as-a-Service backend: DR configuration and discovery APIs, backup-platform integration and replication-state events.",
    systems: [
      { name: "DR configuration & discovery APIs", project: "dr-configuration-apis" },
      { name: "Replication-state events → Kafka", project: "replication-state-events" },
      "Commvault failover / failback integration",
    ],
    highlights: [
      "Designed Spring Boot APIs for DR configuration and hierarchical resource discovery (cloud provider → location → subscription → project) across 3 cloud environments and 200 resource types, on a reusable query framework built with Builder, Specification and Strategy.",
      "Engineered a Commvault API integration for Spring Boot DR workflows, automating VM and volume failover/failback on Azure HCI, OpenShift and private clouds while keeping resource identity mappings intact.",
      "Built event-driven Spring Boot APIs that publish DR replication state to Kafka for 8+ services, with idempotent retries and dual-sink synchronization for reliable event propagation.",
    ],
    technologies: ["Java", "Spring Boot", "Kafka", "JPA", "Commvault", "Azure", "Docker"],
  },
];
