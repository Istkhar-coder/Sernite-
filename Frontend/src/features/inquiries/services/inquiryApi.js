import apiRequest from '../../../services/apiClient';

export function createInquiry(details) {
  return apiRequest('/contacts', { method: 'POST', body: details });
}

export function getAdminSummary() {
  return apiRequest('/admin/summary');
}

export function getAdminInquiries({ status, page, limit }) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (status) params.set('status', status);
  return apiRequest(`/admin/inquiries?${params.toString()}`);
}

export function getAdminInquiry(id) {
  return apiRequest(`/admin/inquiries/${encodeURIComponent(id)}`);
}

export function updateAdminInquiryStatus(id, status) {
  return apiRequest(`/admin/inquiries/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: { status },
  });
}
