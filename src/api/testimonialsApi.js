import apiClient from './apiClient';
import { MOCK_TESTIMONIALS } from '../data/mockData';

/**
 * Fetch all approved testimonials.
 * @returns {Promise<Array>}
 */
export const getTestimonials = async () => {
  try {
    const data = await apiClient.get('/testimonials');
    return data;
  } catch {
    console.warn('Using mock testimonials (backend unavailable).');
    return MOCK_TESTIMONIALS;
  }
};

/**
 * Submit a new anonymous testimonial.
 * @param {{nickname: string, rating: number, message: string}} payload
 * @returns {Promise<Object>}
 */
export const submitTestimonial = async (payload) => {
  try {
    const data = await apiClient.post('/testimonials', payload);
    return data;
  } catch {
    // Optimistic local return so UI can still show the new review
    return {
      id: Date.now(),
      ...payload,
      createdAt: new Date().toISOString(),
      approved: true,
    };
  }
};

/**
 * Fetch aggregated rating stats.
 * @returns {Promise<{averageRating: number, totalReviews: number}>}
 */
export const getRatingStats = async () => {
  try {
    const data = await apiClient.get('/testimonials/stats');
    return data;
  } catch {
    const avg =
      MOCK_TESTIMONIALS.reduce((acc, t) => acc + t.rating, 0) /
      (MOCK_TESTIMONIALS.length || 1);
    return { averageRating: avg.toFixed(1), totalReviews: MOCK_TESTIMONIALS.length };
  }
};
