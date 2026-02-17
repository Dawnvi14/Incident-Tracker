import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all incidents with pagination, filtering, and sorting
export const getIncidents = async (params = {}) => {
  const response = await api.get('/incidents', { params });
  return response.data;
};

// Get single incident by ID
export const getIncidentById = async (id) => {
  const response = await api.get(`/incidents/${id}`);
  return response.data;
};

// Create new incident
export const createIncident = async (data) => {
  const response = await api.post('/incidents', data);
  return response.data;
};

// Update incident
export const updateIncident = async (id, data) => {
  const response = await api.patch(`/incidents/${id}`, data);
  return response.data;
};

// Get unique services for filter dropdown
export const getServices = async () => {
  const response = await api.get('/services');
  return response.data;
};

export default api;

