import { FilterState } from '../types/analytics';

const API_BASE = '/api';

export function buildQueryParams(filters?: Partial<FilterState>): string {
  if (!filters) return '';
  const params = new URLSearchParams();
  if (filters.startDate) params.append('start_date', filters.startDate);
  if (filters.endDate) params.append('end_date', filters.endDate);
  if (filters.deviceType && filters.deviceType !== 'all') params.append('device_type', filters.deviceType);
  if (filters.trafficSource && filters.trafficSource !== 'all') params.append('traffic_source', filters.trafficSource);
  if (filters.country && filters.country !== 'all') params.append('country', filters.country);
  const query = params.toString();
  return query ? `?${query}` : '';
}

export const api = {
  getHealth: async () => {
    const res = await fetch(`${API_BASE}/health`);
    return res.json();
  },
  getOverview: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/overview${buildQueryParams(filters)}`);
    return res.json();
  },
  getTraffic: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/traffic${buildQueryParams(filters)}`);
    return res.json();
  },
  getBehavior: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/behavior${buildQueryParams(filters)}`);
    return res.json();
  },
  getJourneys: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/journeys${buildQueryParams(filters)}`);
    return res.json();
  },
  getFunnel: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/funnel${buildQueryParams(filters)}`);
    return res.json();
  },
  getSources: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/sources${buildQueryParams(filters)}`);
    return res.json();
  },
  getDevices: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/devices${buildQueryParams(filters)}`);
    return res.json();
  },
  getGeography: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/geography${buildQueryParams(filters)}`);
    return res.json();
  },
  getHeatmap: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/heatmap${buildQueryParams(filters)}`);
    return res.json();
  },
  getPages: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/pages${buildQueryParams(filters)}`);
    return res.json();
  },
  getInsights: async (filters?: FilterState) => {
    const res = await fetch(`${API_BASE}/insights${buildQueryParams(filters)}`);
    return res.json();
  },
  getQuality: async () => {
    const res = await fetch(`${API_BASE}/datasets/quality`);
    return res.json();
  },
  getPreview: async (limit: number = 50) => {
    const res = await fetch(`${API_BASE}/datasets/preview?limit=${limit}`);
    return res.json();
  },
  resetSample: async () => {
    const res = await fetch(`${API_BASE}/datasets/sample`);
    return res.json();
  },
  uploadDataset: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE}/datasets/upload`, {
      method: 'POST',
      body: formData,
    });
    return res.json();
  },
  generateReport: async (reportType: string = 'executive', format: string = 'json') => {
    if (format === 'csv') {
      window.open(`${API_BASE}/reports/generate?report_type=${reportType}&format=csv`, '_blank');
      return;
    }
    const res = await fetch(`${API_BASE}/reports/generate?report_type=${reportType}&format=json`, {
      method: 'POST',
    });
    return res.json();
  },
};
