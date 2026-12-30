import apiRequest from '../../../services/apiClient';

export function getCurrentUser() {
  return apiRequest('/auth/me');
}

export function loginUser(credentials) {
  return apiRequest('/auth/login', { method: 'POST', body: credentials });
}

export function loginAdmin(credentials) {
  return apiRequest('/auth/admin/login', { method: 'POST', body: credentials });
}

export function registerUser(details) {
  return apiRequest('/auth/register', { method: 'POST', body: details });
}

export function logout() {
  return apiRequest('/auth/logout', { method: 'POST' });
}
