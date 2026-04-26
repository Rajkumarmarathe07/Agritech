import axios from 'axios';

const API_BASE_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('farmtech_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong while contacting the server.';

    if (error.response?.status === 401) {
      localStorage.removeItem('farmtech_token');
      localStorage.removeItem('farmtech_user');
    }

    return Promise.reject(new Error(message));
  }
);

const unwrap = async (request) => {
  const response = await request;
  return response.data;
};

export const authAPI = {
  register: (payload) => unwrap(api.post('/auth/register', payload)),
  login: (payload) => unwrap(api.post('/auth/login', payload)),
  getCurrentUser: () => unwrap(api.get('/auth/me')),
  updateProfile: (payload) => unwrap(api.put('/auth/me', payload)),
  changePassword: (payload) => unwrap(api.put('/auth/me/password', payload)),
};

export const cropsAPI = {
  getAll: () => unwrap(api.get('/crops')),
  getById: (id) => unwrap(api.get(`/crops/${id}`)),
  create: (payload) => unwrap(api.post('/crops', payload)),
  update: (id, payload) => unwrap(api.put(`/crops/${id}`, payload)),
  delete: (id) => unwrap(api.delete(`/crops/${id}`)),
};

export const fertilizersAPI = {
  getAll: () => unwrap(api.get('/fertilizers')),
  getById: (id) => unwrap(api.get(`/fertilizers/${id}`)),
  create: (payload) => unwrap(api.post('/fertilizers', payload)),
  update: (id, payload) => unwrap(api.put(`/fertilizers/${id}`, payload)),
  delete: (id) => unwrap(api.delete(`/fertilizers/${id}`)),
  getRecommendations: (payload) => unwrap(api.post('/fertilizers/recommendations', payload)),
};

export const productsAPI = {
  getAll: (params) => unwrap(api.get('/products', { params })),
  getById: (id) => unwrap(api.get(`/products/${id}`)),
  create: (payload) => unwrap(api.post('/products', payload)),
  update: (id, payload) => unwrap(api.put(`/products/${id}`, payload)),
  delete: (id) => unwrap(api.delete(`/products/${id}`)),
};

export const ordersAPI = {
  getAll: () => unwrap(api.get('/orders')),
  getById: (id) => unwrap(api.get(`/orders/${id}`)),
  create: (payload) => unwrap(api.post('/orders', payload)),
  update: (id, payload) => unwrap(api.put(`/orders/${id}`, payload)),
  delete: (id) => unwrap(api.delete(`/orders/${id}`)),
};

export const toolsAPI = {
  getAll: () => unwrap(api.get('/tools')),
  getById: (id) => unwrap(api.get(`/tools/${id}`)),
  create: (payload) => unwrap(api.post('/tools', payload)),
  update: (id, payload) => unwrap(api.put(`/tools/${id}`, payload)),
  delete: (id) => unwrap(api.delete(`/tools/${id}`)),
};

export const dealershipsAPI = {
  getAll: (params) => unwrap(api.get('/dealerships', { params })),
  getById: (id) => unwrap(api.get(`/dealerships/${id}`)),
  create: (payload) => unwrap(api.post('/dealerships', payload)),
  update: (id, payload) => unwrap(api.put(`/dealerships/${id}`, payload)),
  delete: (id) => unwrap(api.delete(`/dealerships/${id}`)),
};

export const wallOfFameAPI = {
  getCategories: () => unwrap(api.get('/wall-of-fame/categories')),
  getHonorees: () => unwrap(api.get('/wall-of-fame/honorees')),
  createHonoree: (payload) => unwrap(api.post('/wall-of-fame/honorees', payload)),
  updateHonoree: (id, payload) => unwrap(api.put(`/wall-of-fame/honorees/${id}`, payload)),
  deleteHonoree: (id) => unwrap(api.delete(`/wall-of-fame/honorees/${id}`)),
  getSubmissions: () => unwrap(api.get('/wall-of-fame/submissions')),
  createSubmission: (payload) => unwrap(api.post('/wall-of-fame/submissions', payload)),
  updateSubmission: (id, payload) => unwrap(api.put(`/wall-of-fame/submissions/${id}`, payload)),
  deleteSubmission: (id) => unwrap(api.delete(`/wall-of-fame/submissions/${id}`)),
  approveSubmission: (id) => unwrap(api.patch(`/wall-of-fame/submissions/${id}/approve`)),
  rejectSubmission: (id) => unwrap(api.patch(`/wall-of-fame/submissions/${id}/reject`)),
};

export const shipmentsAPI = {
  getAll: (params) => unwrap(api.get('/shipments', { params })),
  getById: (id) => unwrap(api.get(`/shipments/${id}`)),
  create: (payload) => unwrap(api.post('/shipments', payload)),
  update: (id, payload) => unwrap(api.put(`/shipments/${id}`, payload)),
  delete: (id) => unwrap(api.delete(`/shipments/${id}`)),
  getKPIs: () => unwrap(api.get('/shipments/kpis')),
  getAtRisk: () => unwrap(api.get('/shipments/at-risk')),
  updateStatus: (id, status) => unwrap(api.patch(`/shipments/${id}/status`, { status })),
  getTimeline: (id) => unwrap(api.get(`/shipments/${id}/timeline`)),
};

export const alertsAPI = {
  getAll: (params) => unwrap(api.get('/alerts', { params })),
  getUnread: () => unwrap(api.get('/alerts/unread')),
  create: (payload) => unwrap(api.post('/alerts', payload)),
  update: (id, payload) => unwrap(api.put(`/alerts/${id}`, payload)),
  dismiss: (id) => unwrap(api.delete(`/alerts/${id}`)),
  markRead: (id) => unwrap(api.patch(`/alerts/${id}/read`)),
  markAllRead: () => unwrap(api.patch('/alerts/read-all')),
};

export const disruptionsAPI = {
  getAll: (params) => unwrap(api.get('/disruptions', { params })),
  getById: (id) => unwrap(api.get(`/disruptions/${id}`)),
  create: (payload) => unwrap(api.post('/disruptions', payload)),
  update: (id, payload) => unwrap(api.put(`/disruptions/${id}`, payload)),
  delete: (id) => unwrap(api.delete(`/disruptions/${id}`)),
  getActive: () => unwrap(api.get('/disruptions/active')),
  getByRegion: (region) => unwrap(api.get(`/disruptions/region/${region}`)),
  getHeatmapData: () => unwrap(api.get('/disruptions/heatmap')),
  getCascadeGraph: (id) => unwrap(api.get(`/disruptions/${id}/cascade`)),
};

export const analyticsAPI = {
  getDisruptionTrends: (params) => unwrap(api.get('/analytics/disruption-trends', { params })),
  getPerformanceMetrics: (params) => unwrap(api.get('/analytics/performance', { params })),
  getRouteRiskScores: () => unwrap(api.get('/analytics/route-risks')),
  getCarrierPerformance: (params) => unwrap(api.get('/analytics/carriers', { params })),
  getDashboardSummary: () => unwrap(api.get('/analytics/dashboard')),
};

export const simulatorAPI = {
  runScenario: async (payload) => ({
    scenarioId: `SCN-${Date.now()}`,
    impactScore: Math.round(40 + Math.random() * 50),
    estimatedDelay: Math.round(2 + Math.random() * 14),
    affectedShipments: Math.round(10 + Math.random() * 80),
    reroutes: Math.round(Math.random() * 20),
    costImpact: Math.round(50000 + Math.random() * 500000),
    payload,
  }),
  getScenarios: async () => [],
  saveScenario: async (payload) => ({ id: `SCN-${Date.now()}`, ...payload }),
  getScenarioById: async (id) => ({ id, name: 'Scenario', parameters: {} }),
  compareRoutes: async () => ({ routes: [], recommendation: 'Status quo is optimal given current conditions.' }),
  getImpactAnalysis: async (scenarioId) => ({ scenarioId, summary: 'Low impact. Recommend monitoring.', riskDelta: -5 }),
};

export const mapAPI = {
  getShipmentPositions: async () => {
    const shipments = await shipmentsAPI.getAll();
    return shipments.items.map(({ id, lat, lng, status, riskScore }) => ({
      id,
      lat,
      lng,
      status,
      riskScore,
    }));
  },
  getRoutePaths: async () => [],
  getPortStatus: async () => [
    { name: 'Shanghai', lat: 31.2, lng: 121.5, status: 'congested', congestion: 0.95 },
    { name: 'Rotterdam', lat: 51.9, lng: 4.5, status: 'disrupted', congestion: 0.75 },
    { name: 'Long Beach', lat: 33.7, lng: -118.3, status: 'congested', congestion: 0.82 },
    { name: 'Singapore', lat: 1.3, lng: 103.8, status: 'normal', congestion: 0.4 },
  ],
  getWeatherOverlay: async () => [],
};

export default api;
