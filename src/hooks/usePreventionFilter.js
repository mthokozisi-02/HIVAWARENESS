import { useState, useCallback, useMemo } from 'react';
import { MOCK_PREVENTION_DATA } from '../data/mockData';

export const FILTER_OPTIONS = [
  { value: 'all', label: 'All Methods', icon: '🔍' },
  { value: 'condoms', label: 'Condoms', icon: '🛡️' },
  { value: 'prep', label: 'PrEP', icon: '💊' },
  { value: 'birth-control', label: 'Birth Control', icon: '🔵' },
  { value: 'emergency', label: 'Emergency EC', icon: '⚡' },
  { value: 'testing', label: 'HIV Testing', icon: '🧪' },
  { value: 'dual-protection', label: 'Dual Protection', icon: '🔐' },
];

/**
 * Custom hook — manages the active prevention filter and filtered data.
 * @param {Array} externalData - Data from API; falls back to mock data
 */
export const usePreventionFilter = (externalData = null) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const data = externalData || MOCK_PREVENTION_DATA;

  const filteredData = useMemo(() => {
    if (activeFilter === 'all') return data;
    return data.filter((item) => item.category === activeFilter);
  }, [activeFilter, data]);

  const handleFilterChange = useCallback((value) => {
    setActiveFilter(value);
  }, []);

  return {
    activeFilter,
    filteredData,
    handleFilterChange,
    filterOptions: FILTER_OPTIONS,
    totalCount: data.length,
    filteredCount: filteredData.length,
  };
};
