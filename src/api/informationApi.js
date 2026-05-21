import apiClient from './apiClient';
import { MOCK_PREVENTION_DATA } from '../data/mockData';

/**
 * Fetch all prevention information cards.
 * Falls back to mock data if API is unavailable.
 * @returns {Promise<Array>}
 */
export const getAllPreventionInfo = async () => {
  try {
    const data = await apiClient.get('/information');
    return data;
  } catch {
    console.warn('Using mock prevention data (backend unavailable).');
    return MOCK_PREVENTION_DATA;
  }
};

/**
 * Fetch prevention info filtered by category.
 * @param {string} category - e.g. "condoms", "prep", "birth-control"
 * @returns {Promise<Array>}
 */
export const getPreventionInfoByCategory = async (category) => {
  try {
    const data = await apiClient.get(`/information/category/${category}`);
    return data;
  } catch {
    const filtered = MOCK_PREVENTION_DATA.filter(
      (item) => item.category === category || category === 'all'
    );
    return filtered;
  }
};

/**
 * Fetch a single information article by ID.
 * @param {number|string} id
 * @returns {Promise<Object>}
 */
export const getPreventionInfoById = async (id) => {
  try {
    const data = await apiClient.get(`/information/${id}`);
    return data;
  } catch {
    return MOCK_PREVENTION_DATA.find((item) => item.id === id) || null;
  }
};

/**
 * Fetch myths vs facts content.
 * @returns {Promise<Array>}
 */
export const getMythsFacts = async () => {
  try {
    const data = await apiClient.get('/information/myths-facts');
    return data;
  } catch {
    return [];
  }
};
