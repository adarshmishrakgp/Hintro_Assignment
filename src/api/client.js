const BASE_URL = 'https://mock-backend-hintro.vercel.app';

async function apiFetch(path, userId) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'x-user-id': userId },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const fetchProfile = (userId) => apiFetch('/api/auth/profile', userId);
export const fetchDashboard = (userId) => apiFetch('/api/auth/dashboard', userId);
export const fetchCallStats = (userId) => apiFetch('/api/call-sessions/stats', userId);
export const fetchCallHistory = (userId, limit = 10) =>
  apiFetch(`/api/call-sessions?limit=${limit}`, userId);
