export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const apiBaseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
  let res;
  try {
    res = await fetch(`${apiBaseUrl}/api${path}`, {
      method,
      headers: {
        ...(body && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot reach the server');
  }
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (res.status === 401 && token) {
    localStorage.removeItem('token');
    window.location.assign('/login');
  }
  if (!res.ok) throw Object.assign(new Error(data?.message || 'Request failed'), { fields: data?.fields });
  return data;
}
