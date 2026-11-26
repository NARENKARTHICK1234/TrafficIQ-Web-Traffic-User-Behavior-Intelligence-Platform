import React, { createContext, useContext, useState, useEffect } from 'react';
import { FilterState, QualityReport } from '../types/analytics';
import { api } from '../services/api';

interface AnalyticsContextType {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  updateFilter: (key: keyof FilterState, value: string) => void;
  resetFilters: () => void;
  activeDataset: string;
  refreshTrigger: number;
  triggerRefresh: () => void;
  resetToSampleData: () => Promise<void>;
  globalSearch: string;
  setGlobalSearch: (s: string) => void;
}

const defaultFilters: FilterState = {
  startDate: '',
  endDate: '',
  deviceType: 'all',
  trafficSource: 'all',
  country: 'all',
};

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

export const AnalyticsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [activeDataset, setActiveDataset] = useState<string>('website_traffic_10000.csv');
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);
  const [globalSearch, setGlobalSearch] = useState<string>('');

  const triggerRefresh = () => setRefreshTrigger((prev) => prev + 1);

  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const resetToSampleData = async () => {
    await api.resetSample();
    setActiveDataset('website_traffic_10000.csv');
    triggerRefresh();
  };

  useEffect(() => {
    api.getHealth()
      .then((data) => {
        if (data.active_dataset) setActiveDataset(data.active_dataset);
      })
      .catch(() => {});
  }, [refreshTrigger]);

  return (
    <AnalyticsContext.Provider
      value={{
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        activeDataset,
        refreshTrigger,
        triggerRefresh,
        resetToSampleData,
        globalSearch,
        setGlobalSearch,
      }}
    >
      {children}
    </AnalyticsContext.Provider>
  );
};

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) throw new Error('useAnalytics must be used within an AnalyticsProvider');
  return context;
};
