export interface BentoFeature {
  id: number
  title: string
  description: string
  icon: string
  accent: 'forsythia' | 'saffron' | 'nocturnal' | 'mint'
  widget?: 'gauge' | 'sparkline' | 'counter' | 'heatmap'
  metric?: string
  metricLabel?: string
}

export const BENTO_FEATURES: BentoFeature[] = [
  {
    id: 0,
    title: 'Execution Engine',
    description: 'Sub-100ms cold starts. Deterministic scheduling across distributed nodes with automatic retry backoff.',
    icon: 'cpu',
    accent: 'forsythia',
    widget: 'gauge',
    metric: '99.98',
    metricLabel: 'uptime %',
  },
  {
    id: 1,
    title: 'Observability',
    description: 'Full trace + span visibility for every workflow hop. Exportable to Datadog, Grafana, or your own stack.',
    icon: 'eye',
    accent: 'saffron',
    widget: 'sparkline',
    metric: '14.2ms',
    metricLabel: 'p99 latency',
  },
  {
    id: 2,
    title: 'Model Router',
    description: 'Intelligent routing across GPT-4o, Claude 3.5, Gemini Ultra. Cost-optimized with quality guardrails.',
    icon: 'router',
    accent: 'nocturnal',
  },
  {
    id: 3,
    title: 'Vector Storage',
    description: 'Managed embeddings with sub-5ms similarity search. Native integrations with Pinecone, Weaviate, pgvector.',
    icon: 'database',
    accent: 'mint',
    widget: 'counter',
    metric: '2.4B',
    metricLabel: 'vectors stored',
  },
  {
    id: 4,
    title: 'Trigger Fabric',
    description: 'Webhooks, cron, event streams, and file watchers — all unified behind a single declarative config.',
    icon: 'trigger',
    accent: 'forsythia',
  },
  {
    id: 5,
    title: 'Access Control',
    description: 'Row-level security, RBAC, SSO, and audit logs. SOC 2 Type II certified infrastructure.',
    icon: 'lock',
    accent: 'saffron',
    widget: 'heatmap',
    metric: '100%',
    metricLabel: 'compliance',
  },
]
