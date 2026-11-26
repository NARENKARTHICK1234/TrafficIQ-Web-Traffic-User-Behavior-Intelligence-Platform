export interface FilterState {
  startDate: string;
  endDate: string;
  deviceType: string;
  trafficSource: string;
  country: string;
}

export interface KPICardData {
  title: string;
  value: number | string;
  previous_value?: number | string;
  change_pct: number;
  trend: 'up' | 'down' | 'neutral';
  sparkline: number[];
  unit: string;
}

export interface OverviewData {
  kpis: Record<string, KPICardData>;
  traffic_trend: Array<{
    date: string;
    pageviews: number;
    sessions: number;
    visitors: number;
    conversions: number;
  }>;
  traffic_sources: Array<{
    traffic_source: string;
    sessions: number;
    pct: number;
  }>;
  top_pages: Array<{
    page_url: string;
    page_title: string;
    views: number;
    avg_time: number;
  }>;
  new_vs_returning: Array<{
    date: string;
    new_visitors: number;
    returning_visitors: number;
  }>;
  device_distribution: Array<{
    device_type: string;
    sessions: number;
    pct: number;
  }>;
  conversion_trend: Array<{
    date: string;
    conversions: number;
  }>;
  recent_activity: Array<{
    event_id: string;
    time: string;
    user_id: string;
    event_type: string;
    page: string;
    device: string;
    source: string;
    converted: boolean;
  }>;
}

export interface SankeyLink {
  source: number;
  target: number;
  source_name: string;
  target_name: string;
  value: number;
}

export interface SankeyNode {
  name: string;
}

export interface JourneyData {
  nodes: SankeyNode[];
  links: SankeyLink[];
  top_paths: Array<{ path: string; count: number; pct: number }>;
  entry_pages: Array<{ page: string; entries: number; pct: number }>;
  exit_pages: Array<{ page: string; exits: number; pct: number }>;
  journey_lengths: Array<{ length: number; sessions: number; pct: number }>;
  drop_off_pages: Array<{ page: string; visits: number; exits: number; drop_off_rate: number }>;
  sample_sessions: Array<{
    session_id: string;
    user_id: string;
    timestamp: string;
    device: string;
    traffic_source: string;
    country: string;
    pages_visited: number;
    duration_seconds: number;
    converted: boolean;
    path: string[];
    time_per_page: number[];
  }>;
  total_sessions_analyzed: number;
}

export interface FunnelStage {
  stage: number;
  name: string;
  sessions: number;
  conversion_from_base_pct: number;
  step_conversion_pct: number;
  drop_off_sessions: number;
  drop_off_pct: number;
}

export interface FunnelData {
  stages: FunnelStage[];
  overall_conversion_rate: number;
  bottleneck: {
    stage: string;
    drop_off_pct: number;
  };
  device_funnels: Record<string, { stages: FunnelStage[]; conversion_rate: number }>;
  source_funnels: Record<string, { stages: FunnelStage[]; conversion_rate: number }>;
  daily_trend: Array<{
    date: string;
    total_sessions: number;
    purchases: number;
    conversion_rate: number;
  }>;
}

export interface QualityReport {
  score: number;
  total_records: number;
  total_sessions: number;
  total_users: number;
  columns_count: number;
  missing_values_by_column: Record<string, number>;
  column_types: Record<string, string>;
  issues: string[];
  completeness_pct: number;
  active_dataset: string;
}
