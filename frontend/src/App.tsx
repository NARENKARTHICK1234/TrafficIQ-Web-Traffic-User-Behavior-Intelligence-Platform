import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { OverviewPage } from './pages/OverviewPage';
import { TrafficPage } from './pages/TrafficPage';
import { BehaviorPage } from './pages/BehaviorPage';
import { JourneysPage } from './pages/JourneysPage';
import { FunnelPage } from './pages/FunnelPage';
import { SourcesPage } from './pages/SourcesPage';
import { DevicesPage } from './pages/DevicesPage';
import { GeographyPage } from './pages/GeographyPage';
import { HeatmapPage } from './pages/HeatmapPage';
import { PagesPerformancePage } from './pages/PagesPerformancePage';
import { InsightsPage } from './pages/InsightsPage';
import { DatasetPage } from './pages/DatasetPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

export const App: React.FC = () => {
  return (
    <Routes>
      {/* Route 1: Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Routes 2 - 15: Full-featured Dashboard Routes */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<OverviewPage />} />
        <Route path="/traffic" element={<TrafficPage />} />
        <Route path="/behavior" element={<BehaviorPage />} />
        <Route path="/journeys" element={<JourneysPage />} />
        <Route path="/funnel" element={<FunnelPage />} />
        <Route path="/sources" element={<SourcesPage />} />
        <Route path="/devices" element={<DevicesPage />} />
        <Route path="/geography" element={<GeographyPage />} />
        <Route path="/heatmap" element={<HeatmapPage />} />
        <Route path="/pages" element={<PagesPerformancePage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/dataset" element={<DatasetPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};
