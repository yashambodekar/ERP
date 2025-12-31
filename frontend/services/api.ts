// API service for making requests to the backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = {
  async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      ...options,
      credentials: 'include', // Include cookies for authentication
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  },

  // Auth endpoints
  auth: {
    login: (data: { email: string; password: string }) =>
      api.request('/user/login', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    register: (data: any) =>
      api.request('/user/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    logout: () =>
      api.request('/user/logout', {
        method: 'POST',
      }),
    getCurrentUser: () =>
      api.request('/user/me'),
    changePassword: (data: { oldPassword: string; newPassword: string }) =>
      api.request('/user/change-password', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },

  // Principal endpoints
  principal: {
    getPending: () =>
      api.request('/principal/pending'),
    approveUser: (userId: string) =>
      api.request(`/principal/approve/${userId}`, {
        method: 'POST',
      }),
    rejectUser: (userId: string) =>
      api.request(`/principal/reject/${userId}`, {
        method: 'POST',
      }),
  },
};