const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

export default async function apiRequest(path, { method = 'GET', body } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      credentials: 'include',
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    throw new Error('Could not reach the API server. Check that the backend is running.', { cause: error });
  }

  const responseText = response.status === 204 ? '' : await response.text();
  let result = null;
  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch (error) {
      throw new Error('The API server returned an invalid response.', { cause: error });
    }
  }

  if (!response.ok) {
    const error = new Error(result?.message || 'API request failed.');
    error.status = response.status;
    throw error;
  }

  return result;
}
