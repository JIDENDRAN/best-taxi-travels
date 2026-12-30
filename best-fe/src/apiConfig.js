// src/apiConfig.js

/**
 * The base URL for the backend API.
 * Uses VITE_API_URL when set (e.g. http://localhost:5000 for local backend dev),
 * otherwise defaults to the live Render backend connected to Neon PostgreSQL.
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://taxi-travels.onrender.com';

export default API_BASE_URL;
