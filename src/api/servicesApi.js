import apiClient from './apiClient';
import { MOCK_SERVICES } from '../data/mockData';

/**
 * Fetch all nearby health and support services.
 * @returns {Promise<Array>}
 */
export const getAllServices = async () => {
  try {
    const data = await apiClient.get('/services');
    return data;
  } catch {
    console.warn('Using mock services data (backend unavailable).');
    return MOCK_SERVICES;
  }
};

/**
 * Fetch services filtered by type.
 * @param {string} type - e.g. "clinic", "counseling", "testing", "pharmacy"
 * @returns {Promise<Array>}
 */
export const getServicesByType = async (type) => {
  try {
    const data = await apiClient.get(`/services/type/${type}`);
    return data;
  } catch {
    if (type === 'all') return MOCK_SERVICES;
    return MOCK_SERVICES.filter((s) => s.type === type);
  }
};

/**
 * Search services by location/keyword.
 * @param {string} query
 * @returns {Promise<Array>}
 */
export const searchServices = async (query) => {
  try {
    const data = await apiClient.get(`/services/search?q=${encodeURIComponent(query)}`);
    return data;
  } catch {
    const q = query.toLowerCase();
    return MOCK_SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q) ||
        s.type.toLowerCase().includes(q)
    );
  }
};
