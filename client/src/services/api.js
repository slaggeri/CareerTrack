const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || 'Something went wrong. Please try again.');
  return payload;
}

export const api = {
  list: params => request(`/applications?${new URLSearchParams(params)}`),
  stats: () => request('/applications/stats'),
  create: data => request('/applications', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/applications/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  remove: id => request(`/applications/${id}`, { method: 'DELETE' })
};
