import type { IconName } from "@/types/icons";

export type ComponentCategory =
  | "AI" | "Storage" | "Orchestration" | "Identity" | "Infra" | "Pipelines" | "Ops";

export type ComponentRuntime = "node" | "python" | "edge";

export type ComponentStatus = "stable" | "beta" | "alpha";

export type ComponentEntry = {
  name: string;
  cat: ComponentCategory;
  tags: string[];
  desc: string;
  popularity: number;
  runtime: ComponentRuntime[];
  version: string;
  status: ComponentStatus;
  updated: string;
};

export const COMPONENTS: ComponentEntry[] = [
  { name: "rag-pipeline", cat: "AI", tags: ["retrieval","rerank","citations"], desc: "Retrieval + rerank + generation with source tracking", popularity: 9824, runtime: ["node","python","edge"], version: "1.2.0", status: "stable", updated: "2d ago" },
  { name: "vector-search", cat: "Storage", tags: ["hnsw","ivf","hybrid"], desc: "HNSW & IVF indexes with sparse/dense hybrid scoring", popularity: 8910, runtime: ["node","python"], version: "2.0.1", status: "stable", updated: "5d ago" },
  { name: "workflows", cat: "Orchestration", tags: ["durable","retry","fanout"], desc: "Durable execution engine — retries, timers, sub-workflows", popularity: 7402, runtime: ["node","python"], version: "0.9.4", status: "beta", updated: "1d ago" },
  { name: "auth", cat: "Identity", tags: ["oauth","oidc","rbac"], desc: "OAuth, magic links, OIDC, RBAC with 30+ providers", popularity: 11203, runtime: ["node","python","edge"], version: "3.1.0", status: "stable", updated: "1w ago" },
  { name: "queue", cat: "Infra", tags: ["priority","delay","dlq"], desc: "Distributed task queue with priority + dead-letter", popularity: 6128, runtime: ["node","python"], version: "1.5.2", status: "stable", updated: "3d ago" },
  { name: "ingest", cat: "Pipelines", tags: ["sync","etl","cdc"], desc: "Connect SaaS sources, keep state synced, batched & idempotent", popularity: 4291, runtime: ["node","python"], version: "0.8.1", status: "beta", updated: "1d ago" },
  { name: "observability", cat: "Ops", tags: ["traces","logs","metrics"], desc: "OTLP traces, logs, metrics for every primitive", popularity: 5829, runtime: ["node","python","edge"], version: "1.0.0", status: "stable", updated: "2w ago" },
  { name: "semantic-cache", cat: "AI", tags: ["llm","cache","embedding"], desc: "LLM response cache keyed on embedding similarity", popularity: 7211, runtime: ["node","python","edge"], version: "1.1.0", status: "stable", updated: "4d ago" },
  { name: "agent-runtime", cat: "AI", tags: ["tools","loop","stream"], desc: "Tool-calling loop with streaming + interrupt handling", popularity: 5102, runtime: ["node","python"], version: "0.7.0", status: "beta", updated: "today" },
  { name: "events", cat: "Infra", tags: ["pubsub","stream","webhook"], desc: "Event-driven primitive — pub/sub + webhook fan-out", popularity: 3902, runtime: ["node","python","edge"], version: "1.0.1", status: "stable", updated: "1w ago" },
  { name: "rate-limit", cat: "Infra", tags: ["token-bucket","window","tier"], desc: "Per-user, per-tier, per-route token-bucket limiter", popularity: 4421, runtime: ["node","python","edge"], version: "1.2.0", status: "stable", updated: "5d ago" },
  { name: "feature-flags", cat: "Ops", tags: ["targeting","gradual","kill"], desc: "Targeted rollouts, kill switches, percentage flags", popularity: 2918, runtime: ["node","python","edge"], version: "0.6.2", status: "beta", updated: "1w ago" },
  { name: "secrets", cat: "Identity", tags: ["kms","rotation","scoped"], desc: "Scoped secret store with KMS rotation + audit log", popularity: 3284, runtime: ["node","python"], version: "1.0.0", status: "stable", updated: "3d ago" },
  { name: "storage", cat: "Storage", tags: ["s3","gcs","azure"], desc: "Multi-cloud blob storage with presigned URLs + lifecycle", popularity: 4890, runtime: ["node","python","edge"], version: "1.4.0", status: "stable", updated: "2d ago" },
  { name: "scheduler", cat: "Orchestration", tags: ["cron","interval","once"], desc: "Cron + interval scheduler with backfill + jitter", popularity: 2402, runtime: ["node","python"], version: "0.9.0", status: "beta", updated: "6d ago" },
  { name: "llm-router", cat: "AI", tags: ["fallback","cost","latency"], desc: "Route prompts across providers by cost/latency/quality", popularity: 6824, runtime: ["node","python","edge"], version: "1.0.3", status: "stable", updated: "today" },
  { name: "embeddings", cat: "AI", tags: ["batch","cache","provider"], desc: "Unified embedding API across providers with batching", popularity: 5102, runtime: ["node","python"], version: "1.1.1", status: "stable", updated: "4d ago" },
  { name: "search", cat: "Storage", tags: ["fulltext","facet","sort"], desc: "Full-text search with facets, sort, BM25 scoring", popularity: 3120, runtime: ["node","python"], version: "0.8.0", status: "alpha", updated: "today" },
];

export const CATEGORIES: ("All" | ComponentCategory)[] = ["All", "AI", "Storage", "Orchestration", "Identity", "Infra", "Pipelines", "Ops"];
export const RUNTIMES: ComponentRuntime[] = ["node", "python", "edge"];

export const CATEGORY_ICONS: Record<ComponentCategory, IconName> = {
  AI: "spark",
  Storage: "db",
  Orchestration: "workflow",
  Identity: "lock",
  Infra: "server",
  Pipelines: "plug",
  Ops: "eye",
};
